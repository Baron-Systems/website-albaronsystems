import type { Metadata } from "next";
import EntryListing from "@/components/media/EntryListing";
import { getMediaPages, getSeoFor } from "@/lib/content";

export function generateMetadata(): Metadata {
  return getSeoFor("news");
}

export default function NewsPage() {
  return <EntryListing type="news" copy={getMediaPages().news} />;
}
