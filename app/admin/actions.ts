"use server";

import { cookies, headers } from "next/headers";
import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import {
  clearFailedLogins,
  loginBlocked,
  recordFailedLogin,
  requireAdmin,
} from "@/lib/auth";
import {
  SESSION_COOKIE,
  SESSION_MAX_AGE_S,
  checkPassword,
  createSessionToken,
  isAuthConfigured,
} from "@/lib/auth/session";
import { getDocDef } from "@/lib/content/registry";
import { ContentValidationError, sanitize, uploadsIn } from "@/lib/content/schema";
import { deleteImageIfUnused, saveImage, UploadError } from "@/lib/entries/uploads";
import { mediaUrl } from "@/lib/entries/config";
import { deleteDoc, readDoc, writeDoc } from "@/lib/content/store";

/* ───────────── Login / logout ───────────── */

export interface LoginState {
  error?: string;
}

async function clientKey(): Promise<string> {
  const h = await headers();
  return h.get("x-forwarded-for")?.split(",")[0].trim() || h.get("x-real-ip") || "local";
}

export async function login(_prev: LoginState, formData: FormData): Promise<LoginState> {
  if (!isAuthConfigured()) {
    return { error: "لوحة التحكم غير مهيّأة: يجب ضبط ADMIN_PASSWORD و SESSION_SECRET على السيرفر." };
  }
  const client = await clientKey();
  if (loginBlocked(client)) {
    return { error: "محاولات كثيرة. حاول مرة أخرى بعد 15 دقيقة." };
  }

  const password = formData.get("password");
  if (typeof password !== "string" || !checkPassword(password)) {
    recordFailedLogin(client);
    await new Promise((r) => setTimeout(r, 600));
    return { error: "كلمة المرور غير صحيحة." };
  }

  clearFailedLogins(client);
  (await cookies()).set(SESSION_COOKIE, createSessionToken(), {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/admin",
    maxAge: SESSION_MAX_AGE_S,
  });
  redirect("/admin");
}

export async function logout(): Promise<void> {
  (await cookies()).delete({ name: SESSION_COOKIE, path: "/admin" });
  redirect("/admin/login");
}

/* ───────────── Content ───────────── */

export interface SaveState {
  ok?: boolean;
  error?: string;
  message?: string;
  data?: unknown;
  updatedAt?: string;
}

const MAX_PAYLOAD = 512 * 1024;

export async function saveContent(_prev: SaveState, formData: FormData): Promise<SaveState> {
  await requireAdmin();

  const def = getDocDef(String(formData.get("docId") ?? ""));
  if (!def) return { error: "مستند غير معروف." };

  const previous = readDoc(def.id)?.data;

  if (formData.get("intent") === "reset") {
    deleteDoc(def.id);
    await dropReplacedUploads(previous, def.defaults);
    revalidatePath("/", "layout");
    return { ok: true, message: "تمت استعادة النص الأصلي.", data: def.defaults };
  }

  const raw = formData.get("payload");
  if (typeof raw !== "string" || raw.length > MAX_PAYLOAD) {
    return { error: "حجم البيانات غير مسموح." };
  }

  let data: unknown;
  try {
    data = sanitize(def.schema, JSON.parse(raw), def.defaults);
  } catch (e) {
    return { error: e instanceof ContentValidationError ? e.message : "تعذّر قراءة البيانات." };
  }

  writeDoc(def.id, data);
  await dropReplacedUploads(previous, data);
  // Content is shared (header, footer, every page): refresh the whole site.
  revalidatePath("/", "layout");
  return {
    ok: true,
    message: "تم الحفظ والنشر على الموقع.",
    data,
    updatedAt: readDoc(def.id)?.updatedAt,
  };
}

/** Removes uploads the old version used and the new one no longer does. */
async function dropReplacedUploads(before: unknown, after: unknown) {
  const kept = new Set(uploadsIn(after));
  for (const name of uploadsIn(before)) if (!kept.has(name)) await deleteImageIfUnused(name);
}

export interface ImageUploadResult {
  src?: string;
  error?: string;
}

/* Stores an image for a content field and returns its URL. The image is only
   referenced (and so kept) once the page that uses it is published. */
export async function uploadContentImage(formData: FormData): Promise<ImageUploadResult> {
  await requireAdmin();
  const file = formData.get("image");
  if (!(file instanceof Blob)) return { error: "لم يتم اختيار صورة." };
  try {
    return { src: mediaUrl(await saveImage(file)) };
  } catch (e) {
    return { error: e instanceof UploadError ? e.message : "تعذّر رفع الصورة." };
  }
}
