import type { Metadata } from "next";
import EditShell from "@/components/edit/EditShell";
import Header from "@/components/SiteHeader";
import Footer from "@/components/Footer";
import GalleryView from "@/components/media/GalleryView";

export const metadata: Metadata = { title: "تعديل صفحة المعرض" };

export default function Edit() {
  return (
    <EditShell scope="mediaPages" currentHref="/admin/edit/gallery" viewHref="/gallery">
      <Header variant="dark" />
      <main className="bg-ivory">
        <GalleryView />
      </main>
      <Footer />
    </EditShell>
  );
}
