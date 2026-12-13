import type { Metadata } from "next";
import DocEditorPage from "@/components/admin/DocEditorPage";

export const metadata: Metadata = { title: "SEO" };

export default function SeoEditor() {
  return <DocEditorPage docId="seo" description="العنوان والوصف اللذان يظهران في نتائج البحث وعند مشاركة الرابط." />;
}
