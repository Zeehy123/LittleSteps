import { View, Pressable, Text, StyleSheet } from "react-native";

type Props = { index: number; total: number; onChange: (i: number) => void };

export default function NavArrows({ index, total, onChange }: Props) {
  return (
    <View style={s.nav}>
      <Pressable
        style={[s.btn, index === 0 && s.disabled]}
        disabled={index === 0}
        onPress={() => onChange(index - 1)}
      >
        <Text style={s.text}>⬅️</Text>
      </Pressable>
      <Pressable
        style={[s.btn, index === total - 1 && s.disabled]}
        disabled={index === total - 1}
        onPress={() => onChange(index + 1)}
      >
        <Text style={s.text}>➡️</Text>
      </Pressable>
    </View>
  );
}

const s = StyleSheet.create({
  nav: { flexDirection: "row", gap: 32, marginTop: 30 },
  btn: { backgroundColor: "#fff", borderRadius: 40, padding: 20 },
  text: { fontSize: 36 },
  disabled: { opacity: 0.3 },
});
