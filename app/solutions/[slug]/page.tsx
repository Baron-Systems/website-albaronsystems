import type { Metadata } from "next";
import { notFound } from "next/navigation";
import SolutionPage from "@/components/solutions/SolutionPage";
import { getSolution, getSolutionSlugs } from "@/lib/content";
import { decodeSlug } from "@/lib/entries/params";

// Prerender every listed solution; ones added later render on first visit.
export function generateStaticParams() {
  return getSolutionSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata(props: PageProps<"/solutions/[slug]">): Promise<Metadata> {
  const solution = getSolution(decodeSlug((await props.params).slug));
  if (!solution) return {};
  return { title: solution.seoTitle || solution.name, description: solution.seoDescription || undefined };
}

export default async function Page(props: PageProps<"/solutions/[slug]">) {
  const slug = decodeSlug((await props.params).slug);
  const solution = getSolution(slug);
  if (!solution) notFound();
  return <SolutionPage slug={slug} solution={solution} />;
}
