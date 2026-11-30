import asyncio, os
import edge_tts

VOICE = "en-GB-LibbyNeural"     
RATE, PITCH = "-8%", "+12Hz"     
OUT = "src/assets/audio"
MAP = "src/services/audioMap.ts"

NAMES = ["Ay","Bee","Cee","Dee","Ee","Eff","Jee","Aitch","Eye","Jay","Kay","El","Em",
         "En","Oh","Pee","Cue","Ar","Ess","Tee","You","Vee","Double you","Ex","Why","Zed"]
WORDS = ["apple","ball","cat","dog","elephant","fish","grapes","hat","ice cream","juice",
         "key","lion","moon","nose","orange","pizza","queen","rabbit","sun","tree",
         "umbrella","violin","whale","xylophone","yacht","zebra"]
NUMS = ["one","two","three","four","five","six","seven","eight","nine","ten","eleven",
        "twelve","thirteen","fourteen","fifteen","sixteen","seventeen","eighteen",
        "nineteen","twenty"]

clips = {}
for i, (name, word) in enumerate(zip(NAMES, WORDS)):
    l = chr(97 + i)
    clips[f"letter_{l}"] = f"{name}! {name} is for {word}!"
    clips[f"ask_start_{l}"] = f"Which letter does {word} start with?"
for i, w in enumerate(NUMS, start=1):
    clips[f"number_{i}"] = f"{w.capitalize()}!"
clips.update({
    "how_many": "How many can you count?",
    "find_small": "Find the small letter!",
    "great_job": "Great job!",
    "try_again": "Oops! Try again!",
})

async def main():
    os.makedirs(OUT, exist_ok=True)
    for key, text in clips.items():
        path = f"{OUT}/{key}.mp3"
        if os.path.exists(path):
            continue
        await edge_tts.Communicate(text, VOICE, rate=RATE, pitch=PITCH).save(path)
        print("made", key)
    lines = [f'  "{k}": require("../assets/audio/{k}.mp3"),' for k in clips]
    with open(MAP, "w") as f:
        f.write("export const AUDIO: Record<string, number> = {\n" + "\n".join(lines) + "\n};\n")

asyncio.run(main())