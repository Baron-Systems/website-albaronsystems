import "server-only";
import fs from "node:fs";
import path from "node:path";
import Database from "better-sqlite3";

/* SQLite-backed key/value store for site content.
   One row per document ("home", "contact", "seo", "solution:<slug>"),
   holding the JSON the admin saved. Missing rows mean "use the defaults". */

const DB_PATH =
  process.env.CONTENT_DB_PATH ?? path.join(process.cwd(), "data", "site.db");

// Reuse one connection across hot reloads in development.
const globalForDb = globalThis as unknown as { __contentDb?: Database.Database };

// Schema is (re)applied once per module load, so hot reloads pick up new tables.
let migrated = false;

export function db(): Database.Database {
  if (!globalForDb.__contentDb) {
    fs.mkdirSync(path.dirname(DB_PATH), { recursive: true });
    const conn = new Database(DB_PATH);
    conn.pragma("journal_mode = WAL");
    conn.pragma("busy_timeout = 5000");
    globalForDb.__contentDb = conn;
  }
  const conn = globalForDb.__contentDb;
  if (migrated) return conn;
  conn.exec(`
    CREATE TABLE IF NOT EXISTS content (
      key        TEXT PRIMARY KEY,
      data       TEXT NOT NULL,
      updated_at TEXT NOT NULL
    );
    CREATE TABLE IF NOT EXISTS entries (
      id         INTEGER PRIMARY KEY AUTOINCREMENT,
      type       TEXT NOT NULL,
      slug       TEXT NOT NULL,
      title      TEXT NOT NULL DEFAULT '',
      excerpt    TEXT NOT NULL DEFAULT '',
      body       TEXT NOT NULL DEFAULT '',
      image      TEXT,
      category   TEXT NOT NULL DEFAULT '',
      published  INTEGER NOT NULL DEFAULT 0,
      date       TEXT NOT NULL,
      created_at TEXT NOT NULL,
      updated_at TEXT NOT NULL,
      UNIQUE (type, slug)
    );
    CREATE INDEX IF NOT EXISTS entries_listing ON entries (type, published, date DESC);
  `);
  migrated = true;
  return conn;
}

export interface StoredDoc {
  data: unknown;
  updatedAt: string;
}

export function readDoc(key: string): StoredDoc | null {
  const row = db()
    .prepare("SELECT data, updated_at FROM content WHERE key = ?")
    .get(key) as { data: string; updated_at: string } | undefined;
  if (!row) return null;
  try {
    return { data: JSON.parse(row.data), updatedAt: row.updated_at };
  } catch {
    return null;
  }
}

export function writeDoc(key: string, data: unknown): void {
  db()
    .prepare(
      `INSERT INTO content (key, data, updated_at) VALUES (?, ?, ?)
       ON CONFLICT(key) DO UPDATE SET data = excluded.data, updated_at = excluded.updated_at`
    )
    .run(key, JSON.stringify(data), new Date().toISOString());
}

export function deleteDoc(key: string): void {
  db().prepare("DELETE FROM content WHERE key = ?").run(key);
}

export function listUpdates(): Record<string, string> {
  const rows = db()
    .prepare("SELECT key, updated_at FROM content")
    .all() as { key: string; updated_at: string }[];
  return Object.fromEntries(rows.map((r) => [r.key, r.updated_at]));
}
