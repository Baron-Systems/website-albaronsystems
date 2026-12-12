import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";

const cairo = localFont({
  src: "../public/fonts/Cairo-var.ttf",
  variable: "--font-cairo",
  weight: "200 1000",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Al Baron Systems — أنظمة البارون",
  description:
    "نبني ونربط ونشغّل الحلول التي يحتاجها عملك. أنظمة أعمال، حلول مخصصة، منصات رقمية، تجهيز وتشغيل وتسويق.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="ar"
      dir="rtl"
      data-scroll-behavior="smooth"
      className={`${cairo.variable} scroll-smooth`}
    >
      <body className="min-h-screen bg-ivory text-navy font-sans antialiased">
        {children}
      </body>
    </html>
  );
}
