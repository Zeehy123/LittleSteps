import { getDb } from "./database";

export type Summary = {
  totalStars: number;
  gamesPlayed: number;
  perfectRounds: number;
  lettersLearned: number;
  numbersLearned: number;
};

export async function saveGameResult(
  gameType: string,
  score: number,
  total: number,
  stars: number,
) {
  const db = await getDb();
  await db.runAsync(
    "INSERT INTO game_results (game_type, score, total, stars, played_at) VALUES (?, ?, ?, ?, ?)",
    [gameType, score, total, stars, new Date().toISOString()],
  );
}

export async function markLearned(kind: "letter" | "number", item: string) {
  const db = await getDb();
  await db.runAsync(
    "INSERT OR IGNORE INTO learned (kind, item) VALUES (?, ?)",
    [kind, item],
  );
}

export async function getSummary(): Promise<Summary> {
  const db = await getDb();
  const games = await db.getFirstAsync<{
    stars: number;
    played: number;
    perfect: number;
  }>(
    `SELECT COALESCE(SUM(stars), 0) AS stars,
            COUNT(*) AS played,
            COALESCE(SUM(CASE WHEN stars = 3 THEN 1 ELSE 0 END), 0) AS perfect
     FROM game_results`,
  );
  const learned = await db.getAllAsync<{ kind: string; n: number }>(
    "SELECT kind, COUNT(*) AS n FROM learned GROUP BY kind",
  );
  const count = (k: string) => learned.find((l) => l.kind === k)?.n ?? 0;
  return {
    totalStars: games?.stars ?? 0,
    gamesPlayed: games?.played ?? 0,
    perfectRounds: games?.perfect ?? 0,
    lettersLearned: count("letter"),
    numbersLearned: count("number"),
  };
}
export type GameRow = {
  id: number;
  game_type: string;
  score: number;
  total: number;
  stars: number;
  played_at: string;
};

export async function getRecentResults(limit = 5): Promise<GameRow[]> {
  const db = await getDb();
  return db.getAllAsync<GameRow>(
    "SELECT * FROM game_results ORDER BY played_at DESC LIMIT ?",
    [limit],
  );
}

export async function resetProgress() {
  const db = await getDb();
  await db.execAsync("DELETE FROM game_results; DELETE FROM learned;");
}
export async function getSetting(key: string): Promise<string | null> {
  const db = await getDb();
  const row = await db.getFirstAsync<{ value: string }>(
    "SELECT value FROM settings WHERE key = ?",
    [key],
  );
  return row?.value ?? null;
}

export async function setSetting(key: string, value: string) {
  const db = await getDb();
  await db.runAsync(
    "INSERT OR REPLACE INTO settings (key, value) VALUES (?, ?)",
    [key, value],
  );
}
