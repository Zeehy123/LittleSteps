import { LinearGradient } from "expo-linear-gradient";
import { useRouter } from "expo-router";
import { useEffect, useState } from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";
import Screen from "../components/Screen";
import { getSetting } from "../db/progressRepository";
import { PALETTE, fonts } from "../theme";

const MENU = [
  {
    label: "Letters",
    emoji: "🔤",
    route: "/alphabet",
    colors: ["#FF6B6B", "#FFA94D"],
  },
  {
    label: "Numbers",
    emoji: "🔢",
    route: "/numbers",
    colors: ["#38D9A9", "#4DABF7"],
  },
  {
    label: "Games",
    emoji: "🎮",
    route: "/games",
    colors: ["#9775FA", "#F783AC"],
  },
  {
    label: "Stars",
    emoji: "⭐",
    route: "/progress",
    colors: ["#FFD43B", "#FFA94D"],
  },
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
    <Screen colors={["#FFF3BF", "#FFC9C9"]} style={s.container}>
      <Text style={s.title}>
        {"LittleSteps".split("").map((ch, i) => (
          <Text key={i} style={{ color: PALETTE[i % PALETTE.length] }}>
            {ch}
          </Text>
        ))}
      </Text>

      <View style={s.grid}>
        {MENU.map((m) => (
          <Pressable
            key={m.label}
            onPress={() => router.push(m.route)}
            style={({ pressed }) => [
              s.shadow,
              pressed && { transform: [{ scale: 0.93 }] },
            ]}
          >
            <LinearGradient colors={m.colors} style={s.card}>
              <Text style={s.emoji}>{m.emoji}</Text>
              <Text style={s.label}>{m.label}</Text>
            </LinearGradient>
          </Pressable>
        ))}
      </View>

      <Pressable style={s.parent} onPress={() => router.push("/parent")}>
        <Text style={{ fontFamily: fonts.bold }}>🔒 Parents</Text>
      </Pressable>
    </Screen>
  );
}

const s = StyleSheet.create({
  container: { alignItems: "center", paddingTop: 80 },
  title: {
    fontSize: 52,
    fontFamily: fonts.bold,
    marginBottom: 24,
    textShadowColor: "#fff",
    textShadowRadius: 6,
    textShadowOffset: { width: 0, height: 2 },
  },
  grid: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "center",
    gap: 18,
    padding: 16,
  },
  shadow: {
    borderRadius: 32,
    elevation: 8,
    shadowColor: "#000",
    shadowOpacity: 0.25,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 4 },
  },
  card: {
    width: 155,
    height: 155,
    borderRadius: 32,
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 4,
    borderColor: "#fff",
  },
  emoji: { fontSize: 60 },
  label: { fontSize: 26, fontFamily: fonts.bold, color: "#fff", marginTop: 4 },
  parent: { position: "absolute", bottom: 40, right: 24, padding: 10 },
});
