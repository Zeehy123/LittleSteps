import Confetti from "@/components/Confetti";
import { useLocalSearchParams, useRouter } from "expo-router";
import { useEffect, useRef, useState } from "react";
import { Image, Pressable, StyleSheet, Text, View } from "react-native";
import Screen from "../components/Screen";
import { saveGameResult } from "../db/progressRepository";
import { buildRound, GameType, starsFor } from "../features/games/logic";
import { speak, stopSpeaking } from "../services/audio";
import { fonts, PALETTE } from "../theme";
export default function Play() {
  const router = useRouter();
  const { type } = useLocalSearchParams<{ type: GameType }>();
  const gameType: GameType =
    type === "numbers" || type === "case" ? type : "letters";
  const [round, setRound] = useState(() => buildRound(gameType));
  const [qi, setQi] = useState(0);
  const [score, setScore] = useState(0);
  const [missed, setMissed] = useState(false);

  const [wrong, setWrong] = useState<string[]>([]);
  const [locked, setLocked] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const finished = qi >= round.length;
  const q = round[qi];
  const stars = starsFor(score, round.length);

  useEffect(() => {
    if (!finished) speak(q.speak, q.key);
    return () => stopSpeaking();
  }, [qi, round]);

  useEffect(
    () => () => {
      if (timer.current) clearTimeout(timer.current);
    },
    [],
  );

  const onPick = (opt: string) => {
    if (locked || wrong.includes(opt)) return;
    if (opt === q.answer) {
      setLocked(true);
      if (!missed) setScore((s) => s + 1);
      speak("Great job!", "great__job");
      timer.current = setTimeout(() => {
        setQi((i) => i + 1);
        setMissed(false);
        setWrong([]);
        setLocked(false);
      }, 1000);
    } else {
      setMissed(true);
      setWrong((w) => [...w, opt]);
      speak("Try again", "try_again");
    }
  };

  const restart = () => {
    setRound(buildRound(gameType));
    setQi(0);
    setScore(0);
    setMissed(false);
    setWrong([]);
    setLocked(false);
  };
  useEffect(() => {
    if (finished)
      saveGameResult(gameType, score, round.length, stars).catch(console.error);
  }, [finished]);
  if (finished) {
    return (
      <Screen colors={["#FFF3BF", "#D3F9D8"]} style={s.container}>
        {stars > 0 && <Confetti />}
        <Text style={s.title}>All done! 🎉</Text>
        <Text style={s.stars}>{"⭐".repeat(stars) || "💪"}</Text>
        <Text style={s.sub}>
          {score} / {round.length} first try
        </Text>
        <Pressable style={s.btn} onPress={restart}>
          <Text style={s.btnText}>Play again</Text>
        </Pressable>
        <Pressable style={s.btn} onPress={() => router.replace("/")}>
          <Text style={s.btnText}>🏠 Home</Text>
        </Pressable>
      </Screen>
    );
  }

  return (
    <Screen colors={["#FFF3BF", "#D3F9D8"]} style={s.container}>
      <Pressable onPress={() => router.back()} style={s.back}>
        <Text style={s.backText}>⬅️</Text>
      </Pressable>
      <Text style={s.progress}>
        {qi + 1} / {round.length}
      </Text>

      <Pressable onPress={() => speak(q.speak, q.key)}>
        {q.image ? (
          <Image
            source={q.image}
            style={{ width: 170, height: 170 }}
            resizeMode="contain"
          />
        ) : (
          <Text
            style={[
              s.display,
              gameType === "case" && {
                fontSize: 120,
                fontFamily: fonts.bold,
                color: "#FF6B6B",
              },
            ]}
          >
            {q.display}
          </Text>
        )}
      </Pressable>

      <View style={s.options}>
        {q.options.map((opt, idx) => (
          <Pressable
            key={opt}
            onPress={() => onPick(opt)}
            style={[
              s.option,
              {
                backgroundColor: PALETTE[(idx * 3 + qi) % PALETTE.length],
                borderColor: "#fff",
              },
              wrong.includes(opt) && s.wrong,
              locked && opt === q.answer && s.right,
            ]}
          >
            <Text style={s.optionText}>{opt}</Text>
          </Pressable>
        ))}
      </View>
    </Screen>
  );
}

const s = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    gap: 20,
    padding: 20,
  },
  back: { position: "absolute", top: 60, left: 24 },
  backText: { fontSize: 32 },
  progress: { fontSize: 18 },
  display: { fontSize: 70, textAlign: "center", maxWidth: 320 },
  options: { flexDirection: "row", gap: 16, marginTop: 20 },
  option: {
    width: 90,
    height: 90,
    borderRadius: 24,
    backgroundColor: "#fff",
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 3,
    borderColor: "#ddd",
  },
  optionText: { fontSize: 40, fontWeight: "800", fontFamily: fonts.bold },
  wrong: { backgroundColor: "#FFCDD2", borderColor: "#E57373", opacity: 0.6 },
  right: { backgroundColor: "#C8E6C9", borderColor: "#66BB6A" },
  title: { fontSize: 36, fontWeight: "800", fontFamily: fonts.bold },
  stars: { fontSize: 56, fontFamily: fonts.bold },
  sub: { fontSize: 20 },
  btn: {
    backgroundColor: "#7986CB",
    paddingVertical: 14,
    paddingHorizontal: 32,
    borderRadius: 28,
  },
  btnText: {
    color: "#fff",
    fontSize: 20,
    fontWeight: "700",
    fontFamily: fonts.bold,
  },
});
