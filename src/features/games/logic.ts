import { IMAGES } from "../../data/imageMap";
import { LETTERS } from "../../data/letters";
export type GameType = "letters" | "numbers" | "case";
export type Question = {
  key?: string;
  display: string; // what the child sees
  speak: string; // what we say aloud
  options: string[];
  answer: string;
  image?: number;
};

function shuffle<T>(arr: T[]): T[] {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function pickOptions(pool: string[], correct: string, total = 3): string[] {
  const others = shuffle(pool.filter((p) => p !== correct)).slice(0, total - 1);
  return shuffle([correct, ...others]);
}

function letterQuestion(): Question {
  const item = LETTERS[Math.floor(Math.random() * LETTERS.length)];
  return {
    key: `ask_start_${item.letter.toLowerCase()}`,
    display: item.emoji,
    speak: `Which letter does ${item.word} start with?`,
    options: pickOptions(
      LETTERS.map((l) => l.letter),
      item.letter,
    ),
    answer: item.letter,
    image: IMAGES[item.letter.toLowerCase()],
  };
}

function numberQuestion(): Question {
  const n = Math.floor(Math.random() * 10) + 1; // 1-10 for v1
  const emoji = ["🍎", "⭐", "🐟", "🎈", "🐱"][Math.floor(Math.random() * 5)];
  return {
    key: "how_many",
    display: emoji.repeat(n),
    speak: "How many can you count?",
    options: pickOptions(
      Array.from({ length: 10 }, (_, i) => String(i + 1)),
      String(n),
    ),
    answer: String(n),
  };
}
function caseQuestion(): Question {
  const item = LETTERS[Math.floor(Math.random() * LETTERS.length)];
  const lower = item.letter.toLowerCase();
  return {
    key: "find_small",
    display: item.letter,
    speak: `Find the small letter for ${item.letter}`,
    options: pickOptions(
      LETTERS.map((l) => l.letter.toLowerCase()),
      lower,
    ),
    answer: lower,
  };
}
const makers = {
  letters: letterQuestion,
  numbers: numberQuestion,
  case: caseQuestion,
};

export function buildRound(type: GameType, count = 5): Question[] {
  return Array.from({ length: count }, makers[type]);
}
// Stars are based on first-try correct answers
export function starsFor(correct: number, total: number): number {
  if (correct === total) return 3;
  if (correct >= total * 0.6) return 2;
  if (correct >= 1) return 1;
  return 0;
}
