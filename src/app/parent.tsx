import { useFocusEffect, useRouter } from "expo-router";
import { useCallback, useState } from "react";
import {
  Alert,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";
import {
  GameRow,
  getRecentResults,
  getSummary,
  resetProgress,
  Summary,
} from "../db/progressRepository";

function makeGate() {
  const a = 6 + Math.floor(Math.random() * 4); // 6-9
  const b = 4 + Math.floor(Math.random() * 6); // 4-9
  return { a, b };
}

const GAME_NAMES: Record<string, string> = {
  letters: "Match the Letter",
  numbers: "Count and Pick",
  case: "Big & Small",
};

export default function Parent() {
  const router = useRouter();
  const [gate, setGate] = useState(makeGate);
  const [answer, setAnswer] = useState("");
  const [unlocked, setUnlocked] = useState(false);
  const [error, setError] = useState(false);

  const [sum, setSum] = useState<Summary | null>(null);
  const [recent, setRecent] = useState<GameRow[]>([]);

  const load = useCallback(() => {
    getSummary().then(setSum).catch(console.error);
    getRecentResults().then(setRecent).catch(console.error);
  }, []);

  useFocusEffect(
    useCallback(() => {
      // Lock again whenever the screen is opened
      setUnlocked(false);
      setAnswer("");
      setError(false);
      setGate(makeGate());
    }, []),
  );

  const check = () => {
    if (Number(answer) === gate.a + gate.b) {
      setUnlocked(true);
      load();
    } else {
      setError(true);
      setAnswer("");
      setGate(makeGate());
    }
  };

  const confirmReset = () => {
    Alert.alert(
      "Reset all progress?",
      "Stars, badges and learning progress will be deleted. This cannot be undone.",
      [
        { text: "Cancel", style: "cancel" },
        {
          text: "Reset",
          style: "destructive",
          onPress: async () => {
            await resetProgress();
            load();
          },
        },
      ],
    );
  };

  if (!unlocked) {
    return (
      <View style={s.center}>
        <Pressable onPress={() => router.back()} style={s.back}>
          <Text style={s.backText}>🏠</Text>
        </Pressable>
        <Text style={s.title}>Grown-ups only 🔒</Text>
        <Text style={s.question}>
          What is {gate.a} + {gate.b}?
        </Text>
        <TextInput
          style={s.input}
          value={answer}
          onChangeText={(t) => {
            setAnswer(t);
            setError(false);
          }}
          keyboardType="number-pad"
          maxLength={2}
          onSubmitEditing={check}
        />
        {error && <Text style={s.error}>Not quite. Try this one.</Text>}
        <Pressable style={s.btn} onPress={check}>
          <Text style={s.btnText}>Unlock</Text>
        </Pressable>
      </View>
    );
  }

  return (
    <ScrollView contentContainerStyle={s.container}>
      <Pressable onPress={() => router.replace("/")} style={s.back}>
        <Text style={s.backText}>🏠</Text>
      </Pressable>
      <Text style={s.title}>Parent area</Text>

      {sum && (
        <View style={s.card}>
          <Text style={s.row}>⭐ Total stars: {sum.totalStars}</Text>
          <Text style={s.row}>🎮 Games played: {sum.gamesPlayed}</Text>
          <Text style={s.row}>
            🔤 Letters learned: {sum.lettersLearned} / 26
          </Text>
          <Text style={s.row}>
            🔢 Numbers learned: {sum.numbersLearned} / 20
          </Text>
        </View>
      )}

      <Text style={s.heading}>Recent games</Text>
      <View style={s.card}>
        {recent.length === 0 && <Text style={s.row}>No games played yet.</Text>}
        {recent.map((r) => (
          <Text key={r.id} style={s.row}>
            {GAME_NAMES[r.game_type] ?? r.game_type}: {r.score}/{r.total} ·{" "}
            {"⭐".repeat(r.stars) || "–"}
            {"  "}({new Date(r.played_at).toLocaleDateString()})
          </Text>
        ))}
      </View>

      <Pressable style={[s.btn, s.danger]} onPress={confirmReset}>
        <Text style={s.btnText}>Reset progress</Text>
      </Pressable>
      <Text
        style={{
          fontSize: 12,
          color: "#666",
          marginTop: 24,
          textAlign: "center",
          paddingHorizontal: 24,
        }}
      >
        Illustrations: OpenMoji (openmoji.org), licensed CC BY-SA 4.0.
      </Text>
    </ScrollView>
  );
}

const s = StyleSheet.create({
  center: {
    flex: 1,
    backgroundColor: "#ECEFF1",
    alignItems: "center",
    justifyContent: "center",
    gap: 16,
  },
  container: {
    alignItems: "center",
    paddingTop: 110,
    paddingBottom: 40,
    backgroundColor: "#ECEFF1",
    minHeight: "100%",
    gap: 12,
  },
  back: { position: "absolute", top: 60, left: 24 },
  backText: { fontSize: 36 },
  title: { fontSize: 30, fontWeight: "800" },
  question: { fontSize: 28, fontWeight: "600" },
  input: {
    width: 120,
    borderWidth: 2,
    borderColor: "#90A4AE",
    borderRadius: 16,
    fontSize: 32,
    textAlign: "center",
    padding: 10,
    backgroundColor: "#fff",
  },
  error: { color: "#D32F2F", fontSize: 16 },
  btn: {
    backgroundColor: "#5C6BC0",
    paddingVertical: 14,
    paddingHorizontal: 36,
    borderRadius: 28,
  },
  danger: { backgroundColor: "#E53935", marginTop: 24 },
  btnText: { color: "#fff", fontSize: 18, fontWeight: "700" },
  heading: { fontSize: 22, fontWeight: "700", marginTop: 12 },
  card: {
    width: 320,
    backgroundColor: "#fff",
    borderRadius: 20,
    padding: 16,
    gap: 8,
  },
  row: { fontSize: 16 },
});
