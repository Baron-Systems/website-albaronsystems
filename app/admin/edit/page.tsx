import type { Metadata } from "next";
import EditShell from "@/components/edit/EditShell";
import HomeView from "@/components/pages/HomeView";
import { getSolutionSlugs } from "@/lib/content";

export const metadata: Metadata = { title: "تعديل الصفحة الرئيسية" };

export default function EditHome() {
  return (
    <EditShell
      scope="home"
      extraDocs={getSolutionSlugs().map((s) => `solution:${s}`)}
      currentHref="/admin/edit"
      viewHref="/"
    >
      <HomeView />
    </EditShell>
  );
}
