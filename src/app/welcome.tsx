import { useRouter } from "expo-router";
import { Pressable, StyleSheet, Text, View } from "react-native";
import { setSetting } from "../db/progressRepository";

export default function Welcome() {
  const router = useRouter();
  const start = async () => {
    await setSetting("onboarded", "1");
    router.replace("/");
  };
  return (
    <View style={s.container}>
      <Text style={s.emoji}>🐣</Text>
      <Text style={s.title}>Welcome to LittleSteps!</Text>
      <Text style={s.sub}>Learn letters and numbers by playing.</Text>
      <Pressable style={s.btn} onPress={start}>
        <Text style={s.btnText}>Let's play!</Text>
      </Pressable>
      <Text style={s.note}>
        For parents: works fully offline. No ads, no chat, and nothing leaves
        this device.
      </Text>
    </View>
  );
}

const s = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#FFF8E1",
    alignItems: "center",
    justifyContent: "center",
    padding: 30,
    gap: 16,
  },
  emoji: { fontSize: 90 },
  title: { fontSize: 32, fontWeight: "800", textAlign: "center" },
  sub: { fontSize: 20, textAlign: "center" },
  btn: {
    backgroundColor: "#FF8A65",
    paddingVertical: 18,
    paddingHorizontal: 48,
    borderRadius: 36,
    marginTop: 10,
  },
  btnText: { color: "#fff", fontSize: 24, fontWeight: "800" },
  note: { fontSize: 14, color: "#666", textAlign: "center", marginTop: 30 },
});
