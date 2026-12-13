/** Route params may arrive percent-encoded (Arabic slugs); normalise them. */
export function decodeSlug(raw: string): string {
  try {
    return decodeURIComponent(raw).normalize("NFKC");
  } catch {
    return raw;
  }
}
