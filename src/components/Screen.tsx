import { LinearGradient } from "expo-linear-gradient";
import { ReactNode, useEffect } from "react";
import { StyleProp, ViewStyle } from "react-native";
import Animated, {
  Easing,
  useAnimatedStyle,
  useSharedValue,
  withDelay,
  withRepeat,
  withTiming,
} from "react-native-reanimated";

type Pct = `${number}%`;
const DECOR: { e: string; top: Pct; left: Pct; d: number }[] = [
  { e: "⭐", top: "6%", left: "8%", d: 0 },
  { e: "☁️", top: "10%", left: "70%", d: 400 },
  { e: "🌈", top: "78%", left: "6%", d: 800 },
  { e: "🎈", top: "82%", left: "78%", d: 200 },
  { e: "✨", top: "45%", left: "88%", d: 600 },
  { e: "🌟", top: "50%", left: "2%", d: 1000 },
];

function Floaty({
  e,
  top,
  left,
  d,
}: {
  e: string;
  top: Pct;
  left: Pct;
  d: number;
}) {
  const y = useSharedValue(0);
  useEffect(() => {
    y.value = withDelay(
      d,
      withRepeat(
        withTiming(-18, { duration: 1800, easing: Easing.inOut(Easing.quad) }),
        -1,
        true,
      ),
    );
  }, []);
  const st = useAnimatedStyle(() => ({ transform: [{ translateY: y.value }] }));
  return (
    <Animated.Text
      pointerEvents="none"
      style={[
        { position: "absolute", top, left, fontSize: 34, opacity: 0.7 },
        st,
      ]}
    >
      {e}
    </Animated.Text>
  );
}

type Props = {
  colors: [string, string];
  style?: StyleProp<ViewStyle>;
  children: ReactNode;
};

export default function Screen({ colors, style, children }: Props) {
  return (
    <LinearGradient colors={colors} style={[{ flex: 1 }, style]}>
      {DECOR.map((p) => (
        <Floaty key={p.e} {...p} />
      ))}
      {children}
    </LinearGradient>
  );
}
