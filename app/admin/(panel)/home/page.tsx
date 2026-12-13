import type { Metadata } from "next";
import DocEditorPage from "@/components/admin/DocEditorPage";

export const metadata: Metadata = { title: "الصفحة الرئيسية" };

export default function HomeEditor() {
  return <DocEditorPage docId="home" description="نصوص أقسام الصفحة الرئيسية بالترتيب الذي تظهر به." />;
}
