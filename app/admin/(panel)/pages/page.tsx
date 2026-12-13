import type { Metadata } from "next";
import DocEditorPage from "@/components/admin/DocEditorPage";

export const metadata: Metadata = { title: "مقدمات الصفحات" };

export default function MediaPagesEditor() {
  return <DocEditorPage docId="mediaPages" description="العنوان والنص التعريفي أعلى صفحات الأخبار والمقالات والمعرض." />;
}
