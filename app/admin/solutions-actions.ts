"use server";

import { revalidatePath } from "next/cache";
import { requireAdmin } from "@/lib/auth";
import { docKeys, getSolutionSlugs } from "@/lib/content";
import { blankSolution } from "@/lib/content/defaults/solutions";
import { deleteDoc, writeDoc } from "@/lib/content/store";
import { isBuiltinSolution } from "@/lib/content/types";
import { slugify } from "@/lib/entries/config";

/* Actions that change content never call redirect(): in this Next.js version a
   redirect from a client-invoked action can drop the cache invalidation, leaving
   public pages stale. They return `redirectTo` and the client navigates. */
export interface SolutionFormState {
  error?: string;
  redirectTo?: string;
}

const MAX_SOLUTIONS = 24;

function saveOrder(slugs: string[]) {
  writeDoc(docKeys.solutionOrder, { slugs });
  revalidatePath("/", "layout");
}

export async function createSolution(_prev: SolutionFormState, fd: FormData): Promise<SolutionFormState> {
  await requireAdmin();
  const name = String(fd.get("name") ?? "").trim().slice(0, 120);
  if (!name) return { error: "اسم الحل مطلوب." };

  const slugs = getSolutionSlugs();
  if (slugs.length >= MAX_SOLUTIONS) return { error: `الحد الأقصى ${MAX_SOLUTIONS} حلًا.` };

  const requested = slugify(String(fd.get("slug") ?? ""));
  const base = requested || slugify(name) || `solution-${Date.now()}`;
  if (requested && slugs.includes(requested)) return { error: `الرابط «${requested}» مستخدم لحل آخر.` };
  let slug = base;
  for (let n = 2; slugs.includes(slug); n++) slug = `${base}-${n}`;

  // A re-added built-in slug starts from its original copy; anything else from the template.
  if (isBuiltinSolution(slug)) deleteDoc(docKeys.solution(slug));
  else writeDoc(docKeys.solution(slug), blankSolution(name));
  saveOrder([...slugs, slug]);
  return { redirectTo: `/admin/edit/solutions/${encodeURIComponent(slug)}` };
}

export async function deleteSolution(fd: FormData): Promise<void> {
  await requireAdmin();
  const slug = String(fd.get("slug") ?? "");
  const slugs = getSolutionSlugs();
  if (!slugs.includes(slug)) return;
  deleteDoc(docKeys.solution(slug));
  saveOrder(slugs.filter((s) => s !== slug));
}

export async function moveSolution(fd: FormData): Promise<void> {
  await requireAdmin();
  const slug = String(fd.get("slug") ?? "");
  const dir = fd.get("dir") === "up" ? -1 : 1;
  const slugs = getSolutionSlugs();
  const i = slugs.indexOf(slug);
  const j = i + dir;
  if (i === -1 || j < 0 || j >= slugs.length) return;
  [slugs[i], slugs[j]] = [slugs[j], slugs[i]];
  saveOrder(slugs);
}

/** Back to the original six in their original order. Added solutions are
    removed; edits made to the original six are kept. */
export async function restoreDefaultSolutions(): Promise<void> {
  await requireAdmin();
  for (const slug of getSolutionSlugs()) {
    if (!isBuiltinSolution(slug)) deleteDoc(docKeys.solution(slug));
  }
  deleteDoc(docKeys.solutionOrder);
  revalidatePath("/", "layout");
}
