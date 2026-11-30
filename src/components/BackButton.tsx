import { useRouter } from "expo-router";
import { Pressable, StyleSheet, Text } from "react-native";

export default function BackButton({ emoji = "🏠" }: { emoji?: string }) {
  const router = useRouter();
  return (
    <Pressable onPress={() => router.back()} style={s.back}>
      <Text style={s.text}>{emoji}</Text>
    </Pressable>
  );
}

const s = StyleSheet.create({
  back: { position: "absolute", top: 60, left: 24 },
  text: { fontSize: 36 },
});
