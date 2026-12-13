import "server-only";
import { readDoc } from "./store";
import { defaultHome } from "./defaults/home";
import { defaultContact, defaultMediaPages, defaultSeo } from "./defaults/site";
import { blankSolution, defaultSolutions } from "./defaults/solutions";
import type {
  ContactContent,
  HomeContent,
  MediaPagesContent,
  SeoContent,
  SeoEntry,
  SeoPageKey,
  SolutionData,
  SolutionSummary,
} from "./types";
import { BUILTIN_SOLUTION_SLUGS, isBuiltinSolution } from "./types";

/* Read API for the public site: stored edits layered over the defaults, so
   fields added to the code later still have a value before anyone edits. */

function isPlain(v: unknown): v is Record<string, unknown> {
  return typeof v === "object" && v !== null && !Array.isArray(v);
}

function merge<T>(base: T, override: unknown): T {
  if (override === undefined || override === null) return base;
  if (isPlain(base) && isPlain(override)) {
    const out: Record<string, unknown> = { ...base };
    for (const [k, v] of Object.entries(override)) {
      out[k] = k in base ? merge((base as Record<string, unknown>)[k], v) : v;
    }
    return out as T;
  }
  if (base === undefined) return override as T;
  if (Array.isArray(base)) return (Array.isArray(override) ? override : base) as T;
  return (typeof override === typeof base ? override : base) as T;
}

function load<T>(key: string, fallback: T): T {
  return merge(fallback, readDoc(key)?.data);
}

export const docKeys = {
  home: "home",
  contact: "contact",
  seo: "seo",
  solutionOrder: "solutions:order",
  solution: (slug: string) => `solution:${slug}`,
};

export function getHome(): HomeContent {
  return load(docKeys.home, defaultHome);
}

export function getContact(): ContactContent {
  return load(docKeys.contact, defaultContact);
}

export function getMediaPages(): MediaPagesContent {
  return load("mediaPages", defaultMediaPages);
}

export function getSeo(): SeoContent {
  return load(docKeys.seo, defaultSeo);
}

export function getSeoFor(page: SeoPageKey): SeoEntry {
  return getSeo()[page];
}

/* ───────────── Solutions (ordered, add/remove from /admin) ───────────── */

/** Slugs of the published solutions, in display order. */
export function getSolutionSlugs(): string[] {
  const stored = readDoc(docKeys.solutionOrder)?.data as { slugs?: unknown } | undefined;
  if (stored && Array.isArray(stored.slugs)) {
    return stored.slugs.filter((s): s is string => typeof s === "string");
  }
  return [...BUILTIN_SOLUTION_SLUGS];
}

/** Defaults a solution's stored edits are layered over. */
export function solutionDefaults(slug: string, name = ""): SolutionData {
  return isBuiltinSolution(slug) ? defaultSolutions[slug] : blankSolution(name);
}

function loadSolution(slug: string, index: number): SolutionData {
  const data = load(docKeys.solution(slug), solutionDefaults(slug));
  return { ...data, num: String(index + 1).padStart(2, "0") };
}

/** A listed solution, or null if it does not exist (or was removed). */
export function getSolution(slug: string): SolutionData | null {
  const index = getSolutionSlugs().indexOf(slug);
  return index === -1 ? null : loadSolution(slug, index);
}

export function getSolutionList(): SolutionSummary[] {
  return getSolutionSlugs().map((slug, i) => {
    const s = loadSolution(slug, i);
    return { slug, num: s.num, label: s.label, name: s.name, summary: s.summary, menuText: s.menuText };
  });
}

export { defaultHome, defaultContact, defaultSeo, defaultSolutions };

/** Current value of any registry document (stored edits over defaults). */
export function getDocValue(id: string, defaults: unknown): unknown {
  return load(id, defaults);
}
