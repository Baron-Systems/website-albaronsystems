import Header from "@/components/Header";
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
