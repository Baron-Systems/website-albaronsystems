import type { Metadata } from "next";

export const metadata: Metadata = {
  title: { default: "لوحة التحكم — Al Baron Systems", template: "%s — لوحة التحكم" },
  robots: { index: false, follow: false },
};

export default function AdminRootLayout({ children }: { children: React.ReactNode }) {
  return <div className="min-h-screen bg-ivory">{children}</div>;
}
