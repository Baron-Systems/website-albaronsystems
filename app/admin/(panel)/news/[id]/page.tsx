import type { Metadata } from "next";
import EntryEditPage from "@/components/admin/EntryEditPage";

export const metadata: Metadata = { title: "تعديل — الأخبار" };

export default async function Page(props: PageProps<"/admin/news/[id]">) {
  const { id } = await props.params;
  const { created } = await props.searchParams;
  return <EntryEditPage type="news" id={id} justCreated={created === "1"} />;
}
