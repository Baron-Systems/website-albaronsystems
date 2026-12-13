import type { Metadata } from "next";
import EntryListing from "@/components/media/EntryListing";
import { getMediaPages, getSeoFor } from "@/lib/content";

export function generateMetadata(): Metadata {
  return getSeoFor("articles");
}

export default function ArticlesPage() {
  return <EntryListing type="article" copy={getMediaPages().articles} />;
}
