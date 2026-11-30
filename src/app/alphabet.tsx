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
import { LETTERS } from "../data/letters";
import { speak, stopSpeaking } from "../services/audio";
export default function Alphabet() {
  const router = useRouter();
  const [index, setIndex] = useState(0);
  const item = LETTERS[index];

  const scale = useSharedValue(1);
  const cardStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
  }));

  const hear = () => {
    scale.value = withSequence(withSpring(1.12), withSpring(1));
    speak(`${item.letter}. ${item.letter} is for ${item.word}`);
  };

  useEffect(() => {
    markLearned("letter", item.letter).catch(console.error);
    hear();
    return () => stopSpeaking();
  }, [index]);

  return (
    <View style={s.container}>
      <BackButton />

      <Pressable onPress={hear}>
        <Animated.View style={[s.card, cardStyle]}>
          <Text style={s.letter}>
            {item.letter}
            {item.letter.toLowerCase()}
          </Text>
          <Text style={s.emoji}>{item.emoji}</Text>
          <Text style={s.word}>{item.word}</Text>
        </Animated.View>
      </Pressable>

      <Text style={s.count}>
        {index + 1} / {LETTERS.length}
      </Text>

      <NavArrows index={index} total={LETTERS.length} onChange={setIndex} />
    </View>
  );
}

const s = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#FFF8E1",
    alignItems: "center",
    justifyContent: "center",
  },

  card: {
    width: 280,
    paddingVertical: 30,
    backgroundColor: "#FF8A65",
    borderRadius: 32,
    alignItems: "center",
  },
  letter: { fontSize: 96, fontWeight: "800", color: "#fff" },
  emoji: { fontSize: 80, marginVertical: 8 },
  word: { fontSize: 32, fontWeight: "700", color: "#fff" },
  count: { marginTop: 20, fontSize: 18 },
});
