import crypto from "node:crypto";

/* Stateless admin session: "<expiry-ms>.<HMAC-SHA256(expiry)>" in an
   httpOnly cookie. Shared by proxy.ts and server code (Node runtime only). */

export const SESSION_COOKIE = "albaron_admin";
export const SESSION_MAX_AGE_S = 8 * 60 * 60; // 8 hours

function secret(): string | null {
  const s = process.env.SESSION_SECRET;
  return s && s.length >= 32 ? s : null;
}

function sign(payload: string, key: string): string {
  return crypto.createHmac("sha256", key).update(payload).digest("base64url");
}

function safeEqual(a: string, b: string): boolean {
  // Hash first so lengths always match and nothing leaks through timing.
  const ha = crypto.createHash("sha256").update(a).digest();
  const hb = crypto.createHash("sha256").update(b).digest();
  return crypto.timingSafeEqual(ha, hb);
}

/** True when both ADMIN_PASSWORD and a long-enough SESSION_SECRET are set. */
export function isAuthConfigured(): boolean {
  return Boolean(process.env.ADMIN_PASSWORD) && secret() !== null;
}

export function checkPassword(candidate: string): boolean {
  const expected = process.env.ADMIN_PASSWORD;
  if (!expected || !isAuthConfigured()) return false;
  return safeEqual(candidate, expected);
}

export function createSessionToken(): string {
  const key = secret();
  if (!key) throw new Error("SESSION_SECRET is missing or shorter than 32 characters");
  const exp = String(Date.now() + SESSION_MAX_AGE_S * 1000);
  return `${exp}.${sign(exp, key)}`;
}

export function verifySessionToken(token: string | undefined): boolean {
  const key = secret();
  if (!key || !token) return false;
  const dot = token.indexOf(".");
  if (dot <= 0) return false;
  const exp = token.slice(0, dot);
  const sig = token.slice(dot + 1);
  if (!/^\d+$/.test(exp) || Number(exp) < Date.now()) return false;
  return safeEqual(sig, sign(exp, key));
}
