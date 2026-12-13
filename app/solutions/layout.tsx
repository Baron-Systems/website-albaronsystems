import Header from "@/components/SiteHeader";
import Footer from "@/components/Footer";

export default function SolutionsLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <>
      <Header variant="dark" />
      <main>{children}</main>
      <Footer />
    </>
  );
}
