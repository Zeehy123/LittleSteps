import { useRouter } from "expo-router";
import { Pressable, StyleSheet, Text } from "react-native";
import Screen from "../components/Screen";
import { fonts } from "../theme";

const GAMES = [
  { type: "letters", label: "Match the Letter", emoji: "🔤", color: "#FF8A65" },
  { type: "numbers", label: "Count and Pick", emoji: "🔢", color: "#4DB6AC" },
  { type: "case", label: "Big & Small", emoji: "🔠", color: "#F783AC" },
];

export default function Games() {
  const router = useRouter();
  return (
    <Screen colors={["#E5DBFF", "#FFDEEB"]} style={s.container}>
      <Pressable onPress={() => router.back()} style={s.back}>
        <Text style={s.backText}>🏠</Text>
      </Pressable>
      <Text style={s.title}>Pick a game!</Text>
      {GAMES.map((g) => (
        <Pressable
          key={g.type}
          style={[s.card, { backgroundColor: g.color }]}
          onPress={() =>
            router.push({ pathname: "/play", params: { type: g.type } })
          }
        >
          <Text style={s.emoji}>{g.emoji}</Text>
          <Text style={s.label}>{g.label}</Text>
        </Pressable>
      ))}
    </Screen>
  );
}

const s = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    gap: 20,
  },
  back: { position: "absolute", top: 60, left: 24 },
  backText: { fontSize: 36 },
  title: {
    fontSize: 34,
    fontWeight: "800",
    fontFamily: fonts.bold,
    marginBottom: 10,
  },
  card: {
    width: 300,
    height: 120,
    borderRadius: 28,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 16,
  },
  emoji: { fontSize: 48 },
  label: {
    fontSize: 24,
    fontWeight: "700",
    fontFamily: fonts.bold,
    color: "#fff",
  },
});
