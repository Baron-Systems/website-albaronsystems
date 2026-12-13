"use server";

import { revalidatePath } from "next/cache";
import { requireAdmin } from "@/lib/auth";
import { LIMITS, collections, slugify, type EntryType } from "@/lib/entries/config";
import {
  createEntry,
  deleteEntry,
  getEntryById,
  slugTaken,
  uniqueSlug,
  updateEntry,
} from "@/lib/entries/store";
import { UploadError, deleteImageIfUnused, saveImage } from "@/lib/entries/uploads";

/* Actions that change content never call redirect(): in this Next.js version a
   redirect from a client-invoked action can drop the cache invalidation, leaving
   public pages stale. They return `redirectTo` and the client navigates. */
export interface EntryFormState {
  ok?: boolean;
  error?: string;
  message?: string;
  redirectTo?: string;
}

function text(fd: FormData, key: string, max: number): string {
  const v = fd.get(key);
  if (typeof v !== "string") return "";
  return v.replace(/\r\n?/g, "\n").replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, "").trim().slice(0, max);
}

function validDate(value: string): string {
  return /^\d{4}-\d{2}-\d{2}$/.test(value) && !Number.isNaN(Date.parse(value))
    ? value
    : new Date().toISOString().slice(0, 10);
}

// Uploads can arrive as File or plain Blob depending on how the action is called.
function uploadedFile(fd: FormData, key: string): Blob | null {
  const f = fd.get(key);
  return f instanceof Blob && f.size > 0 ? f : null;
}

function refreshSite() {
  revalidatePath("/", "layout");
}

/* ───────────── News & articles ───────────── */

export async function saveEntry(_prev: EntryFormState, fd: FormData): Promise<EntryFormState> {
  await requireAdmin();

  const type = fd.get("type");
  if (type !== "news" && type !== "article") return { error: "نوع غير معروف." };
  const col = collections[type];
  const id = Number(fd.get("id")) || null;
  const existing = id ? getEntryById(id) : null;
  if (id && (!existing || existing.type !== type)) return { error: "العنصر غير موجود." };

  const title = text(fd, "title", LIMITS.title);
  if (!title) return { error: "العنوان مطلوب." };

  const requestedSlug = slugify(text(fd, "slug", LIMITS.slug * 2));
  let slug: string;
  if (requestedSlug) {
    if (slugTaken(type, requestedSlug, id ?? undefined)) {
      return { error: `الرابط «${requestedSlug}» مستخدم في ${col.singular} آخر.` };
    }
    slug = requestedSlug;
  } else {
    slug = uniqueSlug(type, slugify(title) || `${type}-${Date.now()}`, id ?? undefined);
  }

  let image = existing?.image ?? null;
  const file = uploadedFile(fd, "image");
  try {
    if (file) image = await saveImage(file);
    else if (fd.get("removeImage") === "on") image = null;
  } catch (e) {
    return { error: e instanceof UploadError ? e.message : "تعذّر رفع الصورة." };
  }

  const input = {
    type,
    slug,
    title,
    excerpt: text(fd, "excerpt", LIMITS.excerpt),
    body: text(fd, "body", LIMITS.body),
    category: text(fd, "category", LIMITS.category),
    date: validDate(text(fd, "date", 10)),
    published: fd.get("published") === "on",
    image,
  } as const;

  if (existing) {
    updateEntry(existing.id, input);
    if (existing.image !== image) await deleteImageIfUnused(existing.image);
    refreshSite();
    return { ok: true, message: input.published ? "تم الحفظ والنشر." : "تم الحفظ كمسودة." };
  }

  const newId = createEntry(input);
  refreshSite();
  return { ok: true, redirectTo: `${col.adminBase}/${newId}?created=1` };
}

export async function deleteEntryAction(fd: FormData): Promise<void> {
  await requireAdmin();
  const entry = getEntryById(Number(fd.get("id")));
  if (!entry) return;
  deleteEntry(entry.id);
  await deleteImageIfUnused(entry.image);
  refreshSite();
}

/* ───────────── Gallery ───────────── */

export interface UploadResult {
  ok?: boolean;
  error?: string;
}

/** One image per call, so each request stays under the body size limit. */
export async function uploadGalleryImage(fd: FormData): Promise<UploadResult> {
  await requireAdmin();
  const file = uploadedFile(fd, "image");
  if (!file) return { error: "لم يتم اختيار صورة." };
  let image: string;
  try {
    image = await saveImage(file);
  } catch (e) {
    return { error: e instanceof UploadError ? e.message : "تعذّر رفع الصورة." };
  }
  const type: EntryType = "gallery";
  createEntry({
    type,
    slug: image.slice(0, 32),
    title: text(fd, "title", LIMITS.title),
    excerpt: "",
    body: "",
    category: text(fd, "category", LIMITS.category),
    date: new Date().toISOString().slice(0, 10),
    published: true,
    image,
  });
  refreshSite();
  return { ok: true };
}

export async function updateGalleryItem(_prev: EntryFormState, fd: FormData): Promise<EntryFormState> {
  await requireAdmin();
  const entry = getEntryById(Number(fd.get("id")));
  if (!entry || entry.type !== "gallery") return { error: "الصورة غير موجودة." };
  updateEntry(entry.id, {
    title: text(fd, "title", LIMITS.title),
    category: text(fd, "category", LIMITS.category),
    date: validDate(text(fd, "date", 10)),
    published: fd.get("published") === "on",
  });
  refreshSite();
  return { ok: true, message: "تم الحفظ." };
}
