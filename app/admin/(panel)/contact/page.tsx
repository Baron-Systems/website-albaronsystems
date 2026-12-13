import type { Metadata } from "next";
import DocEditorPage from "@/components/admin/DocEditorPage";

export const metadata: Metadata = { title: "بيانات التواصل" };

export default function ContactEditor() {
  return <DocEditorPage docId="contact" description="تُستخدم في روابط الهاتف وواتساب والبريد في أسفل الموقع وفي زر «تحدث مع أنظمة البارون»." />;
}
