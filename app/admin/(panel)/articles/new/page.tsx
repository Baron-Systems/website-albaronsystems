import type { Metadata } from "next";
import EntryEditPage from "@/components/admin/EntryEditPage";

export const metadata: Metadata = { title: "إضافة — المقالات" };

export default function Page() {
  return <EntryEditPage type="article" id={null} />;
}
