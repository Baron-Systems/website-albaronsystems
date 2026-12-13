import type { Metadata } from "next";
import { notFound } from "next/navigation";
import DocEditorPage from "@/components/admin/DocEditorPage";
import { getSolution } from "@/lib/content";
import { decodeSlug } from "@/lib/entries/params";

export async function generateMetadata(props: PageProps<"/admin/solutions/[slug]">): Promise<Metadata> {
  const solution = getSolution(decodeSlug((await props.params).slug));
  return { title: solution?.name ?? "صفحة حل" };
}

export default async function SolutionEditor(props: PageProps<"/admin/solutions/[slug]">) {
  const slug = decodeSlug((await props.params).slug);
  if (!getSolution(slug)) notFound();
  return <DocEditorPage docId={`solution:${slug}`} back={{ href: "/admin/solutions", label: "الحلول" }} />;
}
