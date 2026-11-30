import BackButton from "@/components/BackButton";
import NavArrows from "@/components/NavArrows";
import { markLearned } from "@/db/progressRepository";
import { useRouter } from "expo-router";
import { useEffect, useState } from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withSequence,
  withSpring,
} from "react-native-reanimated";
import { NUMBERS } from "../data/numbers";
import { speak, stopSpeaking } from "../services/audio";
const OBJECTS = ["🍎", "⭐", "🐟", "🎈", "🐱", "🍪"];

export default function Numbers() {
  const router = useRouter();
  const [index, setIndex] = useState(0);
  const [counted, setCounted] = useState(0);
  const item = NUMBERS[index];
  const object = OBJECTS[index % OBJECTS.length];

  const scale = useSharedValue(1);
  const numStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
  }));

  useEffect(() => {
    setCounted(0);
    speak(`${item.value}. ${item.word}`);
    return () => stopSpeaking();
  }, [index]);

  const tapObject = () => {
    if (counted >= item.value) return;
    const next = counted + 1;
    setCounted(next);
    if (next === item.value) {
      markLearned("number", String(item.value)).catch(console.error);
      scale.value = withSequence(withSpring(1.25), withSpring(1));
      speak(`${next}! ${item.word}`);
    } else {
      speak(String(next));
    }
  };

  return (
    <View style={s.container}>
      <BackButton />

      <Animated.View style={[s.card, numStyle]}>
        <Text style={s.number}>{item.value}</Text>
        <Text style={s.word}>{item.word}</Text>
      </Animated.View>

      <Text style={s.hint}>Tap to count!</Text>

      <View style={s.objects}>
        {Array.from({ length: item.value }).map((_, i) => (
          <Pressable key={i} onPress={tapObject}>
            <Text style={[s.object, i >= counted && s.uncounted]}>
              {object}
            </Text>
          </Pressable>
        ))}
      </View>

      <NavArrows index={index} total={NUMBERS.length} onChange={setIndex} />
    </View>
  );
}

const s = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#E0F7FA",
    alignItems: "center",
    justifyContent: "center",
  },

  card: {
    width: 220,
    paddingVertical: 20,
    backgroundColor: "#4DB6AC",
    borderRadius: 32,
    alignItems: "center",
  },
  number: { fontSize: 100, fontWeight: "800", color: "#fff" },
  word: { fontSize: 28, fontWeight: "700", color: "#fff" },
  hint: { marginTop: 16, fontSize: 18 },
  objects: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "center",
    width: 320,
    minHeight: 200,
    marginTop: 8,
    gap: 4,
  },
  object: { fontSize: 44 },
  uncounted: { opacity: 0.45 },
});
