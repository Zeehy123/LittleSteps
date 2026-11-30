import re, os, urllib.request, urllib.error

SRC = "src/data/letters.ts"
OUT = "src/assets/images/letters"
MAP = "src/data/imageMap.ts"
BASE = "https://raw.githubusercontent.com/hfg-gmuend/openmoji/master/color/618x618/{}.png"

os.makedirs(OUT, exist_ok=True)
text = open(SRC, encoding="utf-8").read()
items = re.findall(r"letter: '([A-Z])', word: '([^']+)', emoji: '([^']+)'", text)

def codes(emoji):
    full = [f"{ord(c):X}" for c in emoji]
    bare = [c for c in full if c != "FE0F"]
    return ["-".join(full), "-".join(bare)]

for letter, word, emoji in items:
    path = f"{OUT}/{letter.lower()}.png"
    if os.path.exists(path):
        continue
    for code in dict.fromkeys(codes(emoji)):
        try:
            urllib.request.urlretrieve(BASE.format(code), path)
            print("ok", letter, word)
            break
        except urllib.error.HTTPError:
            continue
    else:
        print("MISSING", letter, word, emoji)

have = sorted(f[:-4] for f in os.listdir(OUT) if f.endswith(".png"))
lines = [f"  {k}: require('../assets/images/letters/{k}.png')," for k in have]
with open(MAP, "w", encoding="utf-8") as f:
    f.write("export const IMAGES: Record<string, number> = {\n" + "\n".join(lines) + "\n};\n")