import type { Metadata } from "next";
import EntryList from "@/components/admin/EntryList";
import { collections } from "@/lib/entries/config";

export const metadata: Metadata = { title: "الأخبار" };

export default function Page() {
  return <EntryList collection={collections.news} />;
}
