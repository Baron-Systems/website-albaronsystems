import type { Metadata } from "next";
import EditShell from "@/components/edit/EditShell";
import Header from "@/components/SiteHeader";
import Footer from "@/components/Footer";
import EntryListing from "@/components/media/EntryListing";
import { getMediaPages } from "@/lib/content";

export const metadata: Metadata = { title: "تعديل صفحة المقالات" };

export default function Edit() {
  return (
    <EditShell scope="mediaPages" currentHref="/admin/edit/articles" viewHref="/articles">
      <Header variant="dark" />
      <main className="bg-ivory">
        <EntryListing type="article" copy={getMediaPages().articles} />
      </main>
      <Footer />
    </EditShell>
  );
}
