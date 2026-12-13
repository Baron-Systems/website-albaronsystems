import Link from "next/link";
import AdminNav from "@/components/admin/AdminNav";
import { requireAdmin } from "@/lib/auth";
import { logout } from "../actions";

export default async function PanelLayout({ children }: { children: React.ReactNode }) {
  await requireAdmin();

  return (
    <div className="min-h-screen bg-[#f4f3ef] lg:flex">
      <aside className="bg-navy text-white lg:sticky lg:top-0 lg:flex lg:h-screen lg:w-64 lg:shrink-0 lg:flex-col">
        <div className="flex items-center justify-between gap-3 px-5 py-5 lg:py-7">
          <Link href="/admin" className="flex items-center gap-3">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/10">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/logo-mark.png" alt="" className="h-6 w-auto brightness-0 invert" />
            </span>
            <span className="leading-tight">
              <span className="block text-sm font-extrabold tracking-[0.12em]">AL BARON</span>
              <span className="block text-[11px] text-white/45">إدارة المحتوى</span>
            </span>
          </Link>
          <form action={logout} className="lg:hidden">
            <button className="text-xs font-semibold text-white/60 hover:text-gold">خروج</button>
          </form>
        </div>
        <AdminNav />
        <div className="mt-auto hidden border-t border-white/10 px-5 py-4 lg:block">
          <a href="/" target="_blank" rel="noopener" className="flex items-center justify-between rounded-lg px-2 py-2 text-xs font-semibold text-white/60 hover:bg-white/5 hover:text-white">
            فتح الموقع <span>↗</span>
          </a>
          <form action={logout}>
            <button className="w-full rounded-lg px-2 py-2 text-start text-xs font-semibold text-white/60 hover:bg-white/5 hover:text-white">
              تسجيل الخروج
            </button>
          </form>
        </div>
      </aside>
      <main className="min-w-0 flex-1 px-4 pb-16 pt-6 sm:px-8 lg:px-12 lg:pt-12">
        <div className="mx-auto max-w-5xl">{children}</div>
      </main>
    </div>
  );
}
