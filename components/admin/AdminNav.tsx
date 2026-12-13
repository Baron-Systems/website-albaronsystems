"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const icons: Record<string, React.ReactNode> = {
  home: <path d="M3 10.5 12 3l9 7.5V20a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z" />,
  pages: <><rect x="3" y="3" width="18" height="18" rx="2" /><path d="M3 9h18M9 21V9" /></>,
  solutions: <><rect x="3" y="3" width="7" height="7" rx="1.5" /><rect x="14" y="3" width="7" height="7" rx="1.5" /><rect x="3" y="14" width="7" height="7" rx="1.5" /><rect x="14" y="14" width="7" height="7" rx="1.5" /></>,
  news: <><path d="M4 5h13v14a2 2 0 0 0 2 2H6a2 2 0 0 1-2-2z" /><path d="M17 9h3v10a2 2 0 0 1-2 2M8 9h5M8 13h5M8 17h3" /></>,
  articles: <><path d="M14 3H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9z" /><path d="M14 3v6h6M8 13h8M8 17h6" /></>,
  gallery: <><rect x="3" y="4" width="18" height="16" rx="2" /><circle cx="9" cy="10" r="2" /><path d="m21 16-5-5-9 9" /></>,
  contact: <path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2" />,
  seo: <><circle cx="11" cy="11" r="7" /><path d="m21 21-4.3-4.3" /></>,
};

function Icon({ name }: { name: string }) {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="shrink-0">
      {icons[name]}
    </svg>
  );
}

const groups = [
  {
    title: null,
    items: [{ href: "/admin", label: "الرئيسية", icon: "home", exact: true }],
  },
  {
    title: "المحتوى",
    items: [
      { href: "/admin/edit", label: "تعديل الصفحات", icon: "pages" },
      { href: "/admin/solutions", label: "الحلول", icon: "solutions" },
      { href: "/admin/news", label: "الأخبار", icon: "news" },
      { href: "/admin/articles", label: "المقالات", icon: "articles" },
      { href: "/admin/gallery", label: "المعرض", icon: "gallery" },
    ],
  },
  {
    title: "الإعدادات",
    items: [
      { href: "/admin/contact", label: "بيانات التواصل", icon: "contact" },
      { href: "/admin/seo", label: "SEO", icon: "seo" },
    ],
  },
];

export default function AdminNav() {
  const pathname = usePathname();
  return (
    <nav className="flex gap-1 overflow-x-auto px-3 pb-3 lg:flex-col lg:gap-5 lg:pb-0">
      {groups.map((g, gi) => (
        <div key={gi} className="flex gap-1 lg:flex-col">
          {g.title && (
            <span className="hidden px-3 pb-1 text-[11px] font-bold tracking-wide text-white/35 lg:block">{g.title}</span>
          )}
          {g.items.map((item) => {
            const active = "exact" in item && item.exact ? pathname === item.href : pathname.startsWith(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={`flex items-center gap-3 whitespace-nowrap rounded-xl px-3 py-2.5 text-sm font-semibold transition ${
                  active ? "bg-white text-navy shadow-sm" : "text-white/65 hover:bg-white/[0.07] hover:text-white"
                }`}
              >
                <Icon name={item.icon} />
                {item.label}
              </Link>
            );
          })}
        </div>
      ))}
    </nav>
  );
}
