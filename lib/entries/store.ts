import "server-only";
import { db } from "@/lib/content/store";
import type { Entry, EntryType } from "./config";

/* CRUD for news, articles and gallery entries (table "entries"). */

interface Row {
  id: number;
  type: EntryType;
  slug: string;
  title: string;
  excerpt: string;
  body: string;
  image: string | null;
  category: string;
  published: number;
  date: string;
  created_at: string;
  updated_at: string;
}

function toEntry(r: Row): Entry {
  return {
    id: r.id,
    type: r.type,
    slug: r.slug,
    title: r.title,
    excerpt: r.excerpt,
    body: r.body,
    image: r.image,
    category: r.category,
    published: r.published === 1,
    date: r.date,
    createdAt: r.created_at,
    updatedAt: r.updated_at,
  };
}

export function listEntries(type: EntryType, opts: { publishedOnly?: boolean } = {}): Entry[] {
  const rows = db()
    .prepare(
      `SELECT * FROM entries WHERE type = ? ${opts.publishedOnly ? "AND published = 1" : ""}
       ORDER BY date DESC, id DESC`
    )
    .all(type) as Row[];
  return rows.map(toEntry);
}

export function getPublishedBySlug(type: EntryType, slug: string): Entry | null {
  const row = db()
    .prepare("SELECT * FROM entries WHERE type = ? AND slug = ? AND published = 1")
    .get(type, slug) as Row | undefined;
  return row ? toEntry(row) : null;
}

export function getEntryById(id: number): Entry | null {
  const row = db().prepare("SELECT * FROM entries WHERE id = ?").get(id) as Row | undefined;
  return row ? toEntry(row) : null;
}

export function slugTaken(type: EntryType, slug: string, exceptId?: number): boolean {
  const row = db()
    .prepare("SELECT id FROM entries WHERE type = ? AND slug = ? AND id != ?")
    .get(type, slug, exceptId ?? -1);
  return Boolean(row);
}

/** Appends -2, -3, … until the slug is free within its collection. */
export function uniqueSlug(type: EntryType, base: string, exceptId?: number): string {
  let slug = base;
  for (let n = 2; slugTaken(type, slug, exceptId); n++) slug = `${base}-${n}`;
  return slug;
}

export type EntryInput = Omit<Entry, "id" | "createdAt" | "updatedAt">;

export function createEntry(input: EntryInput): number {
  const now = new Date().toISOString();
  const res = db()
    .prepare(
      `INSERT INTO entries (type, slug, title, excerpt, body, image, category, published, date, created_at, updated_at)
       VALUES (@type, @slug, @title, @excerpt, @body, @image, @category, @published, @date, @now, @now)`
    )
    .run({ ...input, published: input.published ? 1 : 0, now });
  return Number(res.lastInsertRowid);
}

export function updateEntry(id: number, input: Partial<EntryInput>): void {
  const current = getEntryById(id);
  if (!current) return;
  const next = { ...current, ...input };
  db()
    .prepare(
      `UPDATE entries SET slug=@slug, title=@title, excerpt=@excerpt, body=@body, image=@image,
       category=@category, published=@published, date=@date, updated_at=@now WHERE id=@id`
    )
    .run({
      id,
      slug: next.slug,
      title: next.title,
      excerpt: next.excerpt,
      body: next.body,
      image: next.image,
      category: next.category,
      published: next.published ? 1 : 0,
      date: next.date,
      now: new Date().toISOString(),
    });
}

export function deleteEntry(id: number): void {
  db().prepare("DELETE FROM entries WHERE id = ?").run(id);
}

/** True while a news/article/gallery entry or a content document uses the upload. */
export function imageInUse(name: string): boolean {
  if (db().prepare("SELECT 1 FROM entries WHERE image = ? LIMIT 1").get(name)) return true;
  // Upload names are hex + extension, so they contain no LIKE wildcards.
  return Boolean(db().prepare("SELECT 1 FROM content WHERE data LIKE ? LIMIT 1").get(`%/media/${name}%`));
}

export function countEntries(): Record<EntryType, { total: number; published: number }> {
  const rows = db()
    .prepare("SELECT type, COUNT(*) total, SUM(published) published FROM entries GROUP BY type")
    .all() as { type: EntryType; total: number; published: number | null }[];
  const out = { news: { total: 0, published: 0 }, article: { total: 0, published: 0 }, gallery: { total: 0, published: 0 } };
  for (const r of rows) out[r.type] = { total: r.total, published: r.published ?? 0 };
  return out;
}
