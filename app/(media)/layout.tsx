import Header from "@/components/SiteHeader";
import Footer from "@/components/Footer";

export default function MediaLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <Header variant="dark" />
      <main className="bg-ivory">{children}</main>
      <Footer />
    </>
  );
}
