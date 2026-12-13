import type { Metadata } from "next";
import EntryEditPage from "@/components/admin/EntryEditPage";

export const metadata: Metadata = { title: "تعديل — المقالات" };

export default async function Page(props: PageProps<"/admin/articles/[id]">) {
  const { id } = await props.params;
  const { created } = await props.searchParams;
  return <EntryEditPage type="article" id={id} justCreated={created === "1"} />;
}
