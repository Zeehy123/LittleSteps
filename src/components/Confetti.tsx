import { useEffect } from "react";
import { Dimensions } from "react-native";
import Animated, {
  Easing,
  useAnimatedStyle,
  useSharedValue,
  withDelay,
  withTiming,
} from "react-native-reanimated";

const { width, height } = Dimensions.get("window");
const PIECES = ["🎉", "⭐", "🎈", "✨", "🌟", "🎊"];

function Piece({ i }: { i: number }) {
  const y = useSharedValue(-60);
  useEffect(() => {
    y.value = withDelay(
      i * 90,
      withTiming(height + 60, { duration: 2600, easing: Easing.linear }),
    );
  }, []);
  const st = useAnimatedStyle(() => ({ transform: [{ translateY: y.value }] }));
  return (
    <Animated.Text
      pointerEvents="none"
      style={[
        { position: "absolute", left: (i * 53) % (width - 40), fontSize: 32 },
        st,
      ]}
    >
      {PIECES[i % PIECES.length]}
    </Animated.Text>
  );
}

export default function Confetti() {
  return (
    <>
      {Array.from({ length: 24 }).map((_, i) => (
        <Piece key={i} i={i} />
      ))}
    </>
  );
}
