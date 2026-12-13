import Link from "next/link";
import { docKeys, getSolutionList } from "@/lib/content";
import { listUpdates } from "@/lib/content/store";
import { countEntries } from "@/lib/entries/store";

function when(iso?: string) {
  return iso ? new Date(iso).toLocaleDateString("ar-u-nu-latn", { day: "numeric", month: "short" }) : null;
}

export default function AdminOverview() {
  const updates = listUpdates();
  const counts = countEntries();
  const solutions = getSolutionList();

  const pages = [
    { href: "/admin/edit", title: "الصفحة الرئيسية", sub: "الواجهة، الأقسام، لماذا البارون…", at: updates[docKeys.home], featured: true },
    ...solutions.map((s) => ({
      href: `/admin/edit/solutions/${encodeURIComponent(s.slug)}`,
      title: s.name,
      sub: `حل ${s.num}`,
      at: updates[docKeys.solution(s.slug)],
      featured: false,
    })),
    { href: "/admin/edit/news", title: "صفحة الأخبار", sub: "العنوان والمقدمة", at: updates.mediaPages, featured: false },
    { href: "/admin/edit/articles", title: "صفحة المقالات", sub: "العنوان والمقدمة", at: updates.mediaPages, featured: false },
    { href: "/admin/edit/gallery", title: "صفحة المعرض", sub: "العنوان والمقدمة", at: updates.mediaPages, featured: false },
  ];

  const collections = [
    { href: "/admin/news", add: "/admin/news/new", label: "الأخبار", addLabel: "خبر جديد", ...counts.news },
    { href: "/admin/articles", add: "/admin/articles/new", label: "المقالات", addLabel: "مقال جديد", ...counts.article },
    { href: "/admin/gallery", add: "/admin/gallery", label: "المعرض", addLabel: "رفع صور", ...counts.gallery },
  ];

  return (
    <>
      <header className="mb-10">
        <p className="text-sm font-semibold text-gold-dark">لوحة التحكم</p>
        <h1 className="mt-1 text-3xl font-extrabold text-navy sm:text-4xl">ماذا تريد أن تعدّل اليوم؟</h1>
        <p className="mt-2 text-navy/55">افتح أي صفحة، واضغط على أي نص فيها لتعديله مباشرة، ثم «نشر».</p>
      </header>

      <section>
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-lg font-extrabold text-navy">صفحات الموقع</h2>
          <Link href="/admin/solutions" className="text-sm font-semibold text-navy/50 hover:text-gold-dark">إدارة الحلول ←</Link>
        </div>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {pages.map((p) => (
            <Link
              key={p.href}
              href={p.href}
              className={`group relative flex flex-col justify-between overflow-hidden rounded-2xl border p-5 transition duration-200 hover:-translate-y-0.5 hover:shadow-xl ${
                p.featured
                  ? "border-navy bg-navy text-white shadow-lg shadow-navy/20 sm:col-span-2 lg:col-span-1 lg:row-span-2"
                  : "border-navy/10 bg-white text-navy shadow-sm shadow-navy/5 hover:border-gold/50 hover:shadow-navy/10"
              }`}
            >
              <div>
                <span className={`text-xs font-semibold ${p.featured ? "text-gold" : "text-navy/40"}`}>{p.sub}</span>
                <h3 className={`mt-1 font-extrabold leading-snug ${p.featured ? "text-2xl" : "text-base"}`}>{p.title}</h3>
              </div>
              <div className="mt-6 flex items-center justify-between text-xs">
                <span className={p.featured ? "text-white/50" : "text-navy/40"}>
                  {p.at ? `عُدّلت ${when(p.at)}` : "النص الأصلي"}
                </span>
                <span
                  className={`inline-flex items-center gap-1 rounded-full px-3 py-1.5 font-bold transition ${
                    p.featured ? "bg-gold text-white" : "bg-navy/5 text-navy group-hover:bg-gold group-hover:text-white"
                  }`}
                >
                  تعديل ✎
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <section className="mt-12">
        <h2 className="mb-4 text-lg font-extrabold text-navy">المحتوى المتجدد</h2>
        <div className="grid gap-3 sm:grid-cols-3">
          {collections.map((c) => (
            <div key={c.href} className="rounded-2xl border border-navy/10 bg-white p-5 shadow-sm shadow-navy/5">
              <Link href={c.href} className="block">
                <span className="text-sm font-bold text-navy/60">{c.label}</span>
                <span className="mt-1 flex items-baseline gap-2">
                  <span className="text-3xl font-extrabold text-navy" dir="ltr">{c.total}</span>
                  <span className="text-xs text-navy/45">{c.published} منشور</span>
                </span>
              </Link>
              <Link
                href={c.add}
                className="mt-4 inline-flex h-9 w-full items-center justify-center rounded-full border border-navy/10 text-xs font-bold text-navy transition hover:border-gold hover:bg-gold hover:text-white"
              >
                + {c.addLabel}
              </Link>
            </div>
          ))}
        </div>
      </section>

      <section className="mt-12">
        <h2 className="mb-4 text-lg font-extrabold text-navy">الإعدادات</h2>
        <div className="grid gap-3 sm:grid-cols-2">
          {[
            { href: "/admin/contact", title: "بيانات التواصل", sub: "الهاتف، واتساب، البريد", at: updates[docKeys.contact] },
            { href: "/admin/seo", title: "SEO", sub: "العناوين والأوصاف في محركات البحث", at: updates[docKeys.seo] },
          ].map((s) => (
            <Link key={s.href} href={s.href} className="flex items-center justify-between rounded-2xl border border-navy/10 bg-white p-5 shadow-sm shadow-navy/5 transition hover:border-gold/50">
              <span>
                <span className="block font-extrabold text-navy">{s.title}</span>
                <span className="mt-0.5 block text-xs text-navy/45">{s.sub}</span>
              </span>
              <span className="text-navy/30">←</span>
            </Link>
          ))}
        </div>
      </section>
    </>
  );
}
