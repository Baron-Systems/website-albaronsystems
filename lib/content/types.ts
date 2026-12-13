/* Shapes of every piece of editable site content.
   Defaults live in ./defaults; stored edits in SQLite (./store). */

export interface OfferingGroup {
  title: string;
  items: string[];
}

export interface Outcome {
  title: string;
  desc: string;
}

export interface FitCase {
  title: string;
  desc: string;
}

export interface HeroLine {
  text: string;
  accent?: boolean;
}

export interface SolutionData {
  /** Display number ("01"…); derived from the solution's position, not stored. */
  num: string;
  label: string;
  name: string;
  /** Short line on the homepage solution card. */
  summary: string;
  /** Short line in the header's solutions menu. */
  menuText: string;
  seoTitle: string;
  seoDescription: string;
  heroTitle: HeroLine[];
  heroLead: string;
  problemTitle: string;
  problemText: string;
  problemPoints: string[];
  offeringGroups: OfferingGroup[];
  outcomes: Outcome[];
  flowKicker: string;
  flowTitle: string;
  flowText: string;
  fitCases: FitCase[];
  cta: string;
  closingText: string;
  /** Optional two-line pull-quote; shown only when both lines are set. */
  quote?: string[];
}

/** The six solutions the site shipped with; they have custom visuals. */
export const BUILTIN_SOLUTION_SLUGS = [
  "business-systems",
  "custom-solutions",
  "digital-experiences",
  "pos-equipment",
  "implementation",
  "growth",
] as const;

export type BuiltinSolutionSlug = (typeof BUILTIN_SOLUTION_SLUGS)[number];

export function isBuiltinSolution(value: string): value is BuiltinSolutionSlug {
  return (BUILTIN_SOLUTION_SLUGS as readonly string[]).includes(value);
}

/** What menus, cards and links need to know about a solution. */
export interface SolutionSummary {
  slug: string;
  num: string;
  label: string;
  name: string;
  summary: string;
  menuText: string;
}

export interface ContactContent {
  /** Phone number as dialled, e.g. +962791234567 */
  phone: string;
  /** WhatsApp number with country code, digits only or with + */
  whatsapp: string;
  email: string;
}

export interface SeoEntry {
  title: string;
  description: string;
}

/* Solution pages keep their SEO on the solution itself. */
export type SeoPageKey = "home" | "news" | "articles" | "gallery";

export type SeoContent = Record<SeoPageKey, SeoEntry>;

interface ListingPage {
  kicker: string;
  title: string;
  lead: string;
  empty: string;
}

/** Intro copy for the news, articles and gallery pages. */
export interface MediaPagesContent {
  news: ListingPage & { readMore: string };
  articles: ListingPage & { readMore: string };
  gallery: ListingPage & { allLabel: string };
}

interface Item {
  num: string;
  title: string;
  desc: string;
}

/** An editable image: a file shipped in /public or an upload served from /media. */
export interface ImageRef {
  src: string;
  alt: string;
}

export interface HomeContent {
  hero: {
    kicker: string;
    titleLine1: string;
    titleLine2: string;
    lead: string;
    primaryCta: string;
    secondaryCta: string;
  };
  /** Intro of the solutions grid; the cards come from the solutions list. */
  solutions: {
    title: string;
    lead: string;
    moreLabel: string;
  };
  manage: { kicker: string; title: string; text: string; features: string[]; image: ImageRef };
  build: { kicker: string; title: string; text: string; highlight: string; webImage: ImageRef; dashboardImage: ImageRef };
  connect: {
    kicker: string;
    title: string;
    text: string;
    items: string[];
    highlight: string;
    image: ImageRef;
  };
  equip: { kicker: string; title: string; text: string; items: string[]; image: ImageRef };
  operate: { kicker: string; title: string; text: string };
  grow: {
    kicker: string;
    titleLine1: string;
    titleLine2: string;
    text: string;
    items: string[];
  };
  converge: { text: string; accent: string };
  howWeWork: { title: string; lead: string; steps: Item[] };
  why: { titleLine1: string; titleAccent: string; reasons: Item[] };
  vision: { kicker: string; title: string; text: string };
  cta: {
    title: string;
    text: string;
    primaryCta: string;
    secondaryCta: string;
  };
}
