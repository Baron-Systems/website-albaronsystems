import type { Metadata } from "next";
import EntryEditPage from "@/components/admin/EntryEditPage";

export const metadata: Metadata = { title: "إضافة — الأخبار" };

export default function Page() {
  return <EntryEditPage type="news" id={null} />;
}
