import "server-only";
import crypto from "node:crypto";
import fs from "node:fs/promises";
import path from "node:path";
import { MAX_IMAGE_BYTES } from "./config";
import { imageInUse } from "./store";

/* Uploaded images live outside /public (in data/uploads by default) and are
   served by app/media/[file]/route.ts. Only raster formats, sniffed from the
   file's bytes; never SVG, which can carry script. */

export const UPLOAD_DIR =
  process.env.UPLOAD_DIR ?? path.join(process.cwd(), "data", "uploads");

const NAME_RE = /^[a-f0-9]{32}\.(jpg|png|webp|gif)$/;

export const CONTENT_TYPES: Record<string, string> = {
  jpg: "image/jpeg",
  png: "image/png",
  webp: "image/webp",
  gif: "image/gif",
};

export class UploadError extends Error {}

function sniff(buf: Buffer): string | null {
  if (buf.length < 12) return null;
  if (buf[0] === 0xff && buf[1] === 0xd8 && buf[2] === 0xff) return "jpg";
  if (buf.subarray(0, 8).equals(Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]))) return "png";
  if (buf.toString("ascii", 0, 4) === "RIFF" && buf.toString("ascii", 8, 12) === "WEBP") return "webp";
  const head = buf.toString("ascii", 0, 6);
  if (head === "GIF87a" || head === "GIF89a") return "gif";
  return null;
}

export function isUploadName(name: string): boolean {
  return NAME_RE.test(name);
}

/** Validates and stores an uploaded image; returns its file name. */
export async function saveImage(file: Blob): Promise<string> {
  if (file.size === 0) throw new UploadError("الملف فارغ.");
  if (file.size > MAX_IMAGE_BYTES) throw new UploadError("حجم الصورة أكبر من 5 ميغابايت.");
  const buf = Buffer.from(await file.arrayBuffer());
  const ext = sniff(buf);
  if (!ext) throw new UploadError("نوع الملف غير مدعوم. الأنواع المسموحة: JPG, PNG, WebP, GIF.");
  const name = `${crypto.randomBytes(16).toString("hex")}.${ext}`;
  await fs.mkdir(/*turbopackIgnore: true*/ UPLOAD_DIR, { recursive: true });
  await fs.writeFile(/*turbopackIgnore: true*/ path.join(UPLOAD_DIR, name), buf, { flag: "wx" });
  return name;
}

/** Deletes an upload once no entry points at it any more. */
export async function deleteImageIfUnused(name: string | null): Promise<void> {
  if (!name || !isUploadName(name) || imageInUse(name)) return;
  await fs.rm(/*turbopackIgnore: true*/ path.join(/*turbopackIgnore: true*/ UPLOAD_DIR, name), { force: true });
}

export async function readImage(name: string): Promise<Buffer | null> {
  if (!isUploadName(name)) return null;
  try {
    return await fs.readFile(/*turbopackIgnore: true*/ path.join(/*turbopackIgnore: true*/ UPLOAD_DIR, name));
  } catch {
    return null;
  }
}
