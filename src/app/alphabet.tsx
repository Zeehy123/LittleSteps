import BackButton from "@/components/BackButton";
import NavArrows from "@/components/NavArrows";
import { markLearned } from "@/db/progressRepository";
import { useEffect, useState } from "react";
import { Image, Pressable, StyleSheet, Text } from "react-native";
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withSequence,
  withSpring,
} from "react-native-reanimated";
import Screen from "../components/Screen";
import { IMAGES } from "../data/imageMap";
import { LETTERS } from "../data/letters";
import { speak, stopSpeaking } from "../services/audio";
import { PALETTE, fonts } from "../theme";
export default function Alphabet() {
  const [index, setIndex] = useState(0);
  const item = LETTERS[index];

  const scale = useSharedValue(1);
  const cardStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
  }));

  const hear = () => {
    scale.value = withSequence(withSpring(1.12), withSpring(1));
    speak(
      `${item.letter}. ${item.letter} is for ${item.word}`,
      `letter_${item.letter.toLowerCase()}`,
    );
  };

  useEffect(() => {
    markLearned("letter", item.letter).catch(console.error);
    hear();
    return () => stopSpeaking();
  }, [index]);

  return (
    <Screen colors={["#FFF3BF", "#FFD8A8"]} style={s.container}>
      <BackButton />

      <Pressable onPress={hear}>
        <Animated.View
          style={[
            s.card,
            cardStyle,
            { backgroundColor: PALETTE[index % PALETTE.length] },
          ]}
        >
          <Text style={s.letter}>
            {item.letter}
            {item.letter.toLowerCase()}
          </Text>
          {IMAGES[item.letter.toLowerCase()] ? (
            <Image
              source={IMAGES[item.letter.toLowerCase()]}
              style={s.image}
              resizeMode="contain"
            />
          ) : (
            <Text style={s.emoji}>{item.emoji}</Text>
          )}
          <Text style={s.word}>{item.word}</Text>
        </Animated.View>
      </Pressable>

      <Text style={s.count}>
        {index + 1} / {LETTERS.length}
      </Text>

      <NavArrows index={index} total={LETTERS.length} onChange={setIndex} />
    </Screen>
  );
}

const s = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
  },

  card: {
    width: 280,
    paddingVertical: 30,
    borderRadius: 32,
    alignItems: "center",
  },
  letter: {
    fontSize: 96,
    fontWeight: "800",
    fontFamily: fonts.bold,
    color: "#fff",
  },
  emoji: { fontSize: 80, marginVertical: 8 },
  image: { width: 130, height: 130, marginVertical: 8 },
  word: {
    fontSize: 32,
    fontWeight: "700",
    fontFamily: fonts.bold,
    color: "#fff",
  },
  count: { marginTop: 20, fontSize: 18 },
});
