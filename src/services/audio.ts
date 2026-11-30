import { createAudioPlayer } from "expo-audio";
import * as Speech from "expo-speech";
import { AUDIO } from "./audioMap";

const player = createAudioPlayer(null);

export function speak(text: string, key?: string) {
  stopSpeaking();
  const src = key ? AUDIO[key] : undefined;
  if (src) {
    player.replace(src);
    player.play();
    return;
  }
  Speech.speak(text, { language: "en-GB", rate: 0.8, pitch: 1.1 });
}

export function stopSpeaking() {
  Speech.stop();
  player.pause();
}
