import { View, Text, Pressable, StyleSheet } from "react-native";
import { useRouter } from "expo-router";

const GAMES = [
  { type: "letters", label: "Match the Letter", emoji: "🔤", color: "#FF8A65" },
  { type: "numbers", label: "Count and Pick", emoji: "🔢", color: "#4DB6AC" },
];

export default function Games() {
  const router = useRouter();
  return (
    <View style={s.container}>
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
    </View>
  );
}

const s = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#EDE7F6",
    alignItems: "center",
    justifyContent: "center",
    gap: 20,
  },
  back: { position: "absolute", top: 60, left: 24 },
  backText: { fontSize: 36 },
  title: { fontSize: 34, fontWeight: "800", marginBottom: 10 },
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
  label: { fontSize: 24, fontWeight: "700", color: "#fff" },
});
