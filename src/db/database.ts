import * as SQLite from "expo-sqlite";

let dbPromise: Promise<SQLite.SQLiteDatabase> | null = null;

export function getDb() {
  if (!dbPromise) {
    dbPromise = (async () => {
      const db = await SQLite.openDatabaseAsync("littlesteps.db");
      await db.execAsync(`
        PRAGMA journal_mode = WAL;
        CREATE TABLE IF NOT EXISTS game_results (
          id INTEGER PRIMARY KEY AUTOINCREMENT,
          game_type TEXT NOT NULL,
          score INTEGER NOT NULL,
          total INTEGER NOT NULL,
          stars INTEGER NOT NULL,
          played_at TEXT NOT NULL
        );
        CREATE TABLE IF NOT EXISTS learned (
          kind TEXT NOT NULL,
          item TEXT NOT NULL,
          PRIMARY KEY (kind, item)
        );
        CREATE TABLE IF NOT EXISTS settings (key TEXT PRIMARY KEY, value TEXT NOT NULL);
      `);
      return db;
    })();
  }
  return dbPromise;
}
