import { useFocusEffect, useRouter } from "expo-router";
import { useCallback, useState } from "react";
import { Pressable, ScrollView, StyleSheet, Text, View } from "react-native";
import { LETTERS } from "../data/letters";
import { NUMBERS } from "../data/numbers";
import { getSummary, Summary } from "../db/progressRepository";
import { BADGES } from "../features/progress/badges";

const EMPTY: Summary = {
  totalStars: 0,
  gamesPlayed: 0,
  perfectRounds: 0,
  lettersLearned: 0,
  numbersLearned: 0,
};

function Bar({
  label,
  value,
  max,
  color,
}: {
  label: string;
  value: number;
  max: number;
  color: string;
}) {
  return (
    <View style={s.barRow}>
      <Text style={s.barLabel}>
        {label} {value}/{max}
      </Text>
      <View style={s.track}>
        <View
          style={[
            s.fill,
            { width: `${(value / max) * 100}%`, backgroundColor: color },
          ]}
        />
      </View>
    </View>
  );
}

export default function Progress() {
  const router = useRouter();
  const [sum, setSum] = useState<Summary>(EMPTY);

  useFocusEffect(
    useCallback(() => {
      getSummary().then(setSum).catch(console.error);
    }, []),
  );

  return (
    <ScrollView contentContainerStyle={s.container}>
      <Pressable onPress={() => router.back()} style={s.back}>
        <Text style={s.backText}>🏠</Text>
      </Pressable>
      <Text style={s.stars}>⭐ {sum.totalStars}</Text>
      <Text style={s.sub}>{sum.gamesPlayed} games played</Text>

      <Bar
        label="Letters"
        value={sum.lettersLearned}
        max={LETTERS.length}
        color="#FF8A65"
      />
      <Bar
        label="Numbers"
        value={sum.numbersLearned}
        max={NUMBERS.length}
        color="#4DB6AC"
      />

      <Text style={s.heading}>Badges</Text>
      <View style={s.badges}>
        {BADGES.map((b) => {
          const got = b.earned(sum);
          return (
            <View key={b.id} style={[s.badge, !got && s.locked]}>
              <Text style={s.badgeEmoji}>{got ? b.emoji : "🔒"}</Text>
              <Text style={s.badgeName}>{b.name}</Text>
            </View>
          );
        })}
      </View>
    </ScrollView>
  );
}

const s = StyleSheet.create({
  container: {
    alignItems: "center",
    paddingTop: 110,
    paddingBottom: 40,
    backgroundColor: "#FFFDE7",
    minHeight: "100%",
  },
  back: { position: "absolute", top: 60, left: 24 },
  backText: { fontSize: 36 },
  stars: { fontSize: 64, fontWeight: "800" },
  sub: { fontSize: 18, marginBottom: 24 },
  barRow: { width: 300, marginBottom: 16 },
  barLabel: { fontSize: 18, fontWeight: "600", marginBottom: 4 },
  track: {
    height: 16,
    borderRadius: 8,
    backgroundColor: "#E0E0E0",
    overflow: "hidden",
  },
  fill: { height: "100%", borderRadius: 8 },
  heading: { fontSize: 26, fontWeight: "800", marginTop: 20 },
  badges: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "center",
    gap: 12,
    padding: 16,
  },
  badge: {
    width: 130,
    padding: 14,
    borderRadius: 20,
    backgroundColor: "#fff",
    alignItems: "center",
  },
  locked: { opacity: 0.4 },
  badgeEmoji: { fontSize: 40 },
  badgeName: {
    fontSize: 15,
    fontWeight: "600",
    marginTop: 4,
    textAlign: "center",
  },
});
