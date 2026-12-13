import type { Metadata } from "next";
import EditShell from "@/components/edit/EditShell";
import Header from "@/components/SiteHeader";
import Footer from "@/components/Footer";
import EntryListing from "@/components/media/EntryListing";
import { getMediaPages } from "@/lib/content";

export const metadata: Metadata = { title: "تعديل صفحة الأخبار" };

export default function Edit() {
  return (
    <EditShell scope="mediaPages" currentHref="/admin/edit/news" viewHref="/news">
      <Header variant="dark" />
      <main className="bg-ivory">
        <EntryListing type="news" copy={getMediaPages().news} />
      </main>
      <Footer />
    </EditShell>
  );
}
