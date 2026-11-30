import { Summary } from "../../db/progressRepository";

export const BADGES = [
  {
    id: "first",
    emoji: "🎮",
    name: "First Game",
    earned: (s: Summary) => s.gamesPlayed >= 1,
  },
  {
    id: "perfect",
    emoji: "🏆",
    name: "Perfect Round",
    earned: (s: Summary) => s.perfectRounds >= 1,
  },
  {
    id: "stars10",
    emoji: "🌟",
    name: "10 Stars",
    earned: (s: Summary) => s.totalStars >= 10,
  },
  {
    id: "letters",
    emoji: "🔤",
    name: "Letter Explorer",
    earned: (s: Summary) => s.lettersLearned >= 26,
  },
  {
    id: "numbers",
    emoji: "🔢",
    name: "Number Ninja",
    earned: (s: Summary) => s.numbersLearned >= 20,
  },
];
