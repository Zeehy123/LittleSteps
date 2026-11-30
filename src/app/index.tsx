import { useRouter } from "expo-router";
import { useEffect, useState } from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";
import { getSetting } from "../db/progressRepository";
const MENU = [
  { label: "Letters", emoji: "🔤", route: "/alphabet", color: "#FF8A65" },
  { label: "Numbers", emoji: "🔢", route: "/numbers", color: "#4DB6AC" },
  { label: "Games", emoji: "🎮", route: "/games", color: "#7986CB" },
  { label: "Stars", emoji: "⭐", route: "/progress", color: "#FFD54F" },
] as const;

export default function Home() {
  const router = useRouter();
  const [ready, setReady] = useState(false);
  useEffect(() => {
    getSetting("onboarded").then((v) =>
      v ? setReady(true) : router.replace("/welcome"),
    );
  }, []);
  if (!ready) return null;
  return (
    <View style={s.container}>
      <Text style={s.title}>LittleSteps</Text>
      <View style={s.grid}>
        {MENU.map((m) => (
          <Pressable
            key={m.label}
            style={[s.card, { backgroundColor: m.color }]}
            onPress={() => router.push(m.route)}
          >
            <Text style={s.emoji}>{m.emoji}</Text>
            <Text style={s.label}>{m.label}</Text>
          </Pressable>
        ))}
      </View>
      <Pressable style={s.parent} onPress={() => router.push("/parent")}>
        <Text>🔒 Parents</Text>
      </Pressable>
    </View>
  );
}

const s = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#FFF8E1",
    alignItems: "center",
    paddingTop: 80,
  },
  title: { fontSize: 40, fontWeight: "800", marginBottom: 30 },
  grid: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "center",
    gap: 16,
    padding: 16,
  },
  card: {
    width: 150,
    height: 150,
    borderRadius: 24,
    alignItems: "center",
    justifyContent: "center",
  },
  emoji: { fontSize: 56 },
  label: { fontSize: 22, fontWeight: "700", color: "#fff", marginTop: 6 },
  parent: { position: "absolute", bottom: 40, right: 24, padding: 10 },
});
