/* Collections of dated entries: news, articles, gallery images.
   Safe to import from client and server code. */

export type EntryType = "news" | "article" | "gallery";

export interface Entry {
  id: number;
  type: EntryType;
  slug: string;
  title: string;
  excerpt: string;
  body: string;
  /** Uploaded file name (served at /media/<name>) or null. */
  image: string | null;
  category: string;
  published: boolean;
  /** Publication date, YYYY-MM-DD. */
  date: string;
  createdAt: string;
  updatedAt: string;
}

export interface CollectionDef {
  type: "news" | "article";
  label: string;
  singular: string;
  publicBase: string;
  adminBase: string;
}

export const collections: Record<"news" | "article", CollectionDef> = {
  news: { type: "news", label: "الأخبار", singular: "خبر", publicBase: "/news", adminBase: "/admin/news" },
  article: { type: "article", label: "المقالات", singular: "مقال", publicBase: "/articles", adminBase: "/admin/articles" },
};

export const LIMITS = {
  title: 200,
  slug: 80,
  excerpt: 600,
  body: 50_000,
  category: 60,
};

export const MAX_IMAGE_BYTES = 5 * 1024 * 1024;

export function mediaUrl(name: string): string {
  return `/media/${name}`;
}

/** URL-safe slug that keeps Arabic and Latin letters and digits. */
export function slugify(input: string): string {
  return input
    .normalize("NFKC")
    .toLowerCase()
    .replace(/[ً-ٰٟـ]/g, "") // Arabic diacritics + tatweel
    .replace(/[^\p{L}\p{N}]+/gu, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, LIMITS.slug)
    .replace(/-+$/g, "");
}

const dateFormat = new Intl.DateTimeFormat("ar-u-nu-latn", {
  year: "numeric",
  month: "long",
  day: "numeric",
  timeZone: "UTC",
});

export function formatDate(date: string): string {
  const d = new Date(`${date}T00:00:00Z`);
  return Number.isNaN(d.getTime()) ? date : dateFormat.format(d);
}
