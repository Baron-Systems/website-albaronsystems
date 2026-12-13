import type { Metadata } from "next";
import { notFound } from "next/navigation";
import EntryDetail from "@/components/media/EntryDetail";
import { mediaUrl } from "@/lib/entries/config";
import { decodeSlug } from "@/lib/entries/params";
import { getPublishedBySlug } from "@/lib/entries/store";

export async function generateMetadata(props: PageProps<"/news/[slug]">): Promise<Metadata> {
  const entry = getPublishedBySlug("news", decodeSlug((await props.params).slug));
  if (!entry) return {};
  return {
    title: `${entry.title} — Al Baron Systems`,
    description: entry.excerpt || undefined,
    openGraph: {
      title: entry.title,
      description: entry.excerpt || undefined,
      type: "article",
      images: entry.image ? [mediaUrl(entry.image)] : undefined,
    },
  };
}

export default async function NewsDetail(props: PageProps<"/news/[slug]">) {
  const entry = getPublishedBySlug("news", decodeSlug((await props.params).slug));
  if (!entry) notFound();
  return <EntryDetail entry={entry} backLabel="كل الأخبار" />;
}
