import type { Metadata } from "next";
import LoginForm from "@/components/admin/LoginForm";
import { isAuthConfigured } from "@/lib/auth/session";

export const metadata: Metadata = { title: "تسجيل الدخول" };
// Read env at request time, not at build time.
export const dynamic = "force-dynamic";

export default function LoginPage() {
  return (
    <main className="flex min-h-screen items-center justify-center px-6">
      <div className="w-full max-w-sm">
        <div className="mb-8 text-center">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/logo-mark.png" alt="" className="mx-auto mb-4 h-14 w-auto" />
          <h1 className="text-2xl font-extrabold text-navy">لوحة التحكم</h1>
          <p className="mt-1 text-sm text-navy/50">إدارة محتوى موقع أنظمة البارون</p>
        </div>
        <div className="rounded-2xl border border-navy/10 bg-white p-6 shadow-xl shadow-navy/5">
          {isAuthConfigured() ? (
            <LoginForm />
          ) : (
            <p className="text-sm leading-relaxed text-red-700">
              لوحة التحكم غير مهيّأة. اضبط المتغيرين <code dir="ltr">ADMIN_PASSWORD</code> و{" "}
              <code dir="ltr">SESSION_SECRET</code> (32 حرفًا على الأقل) في ملف <code dir="ltr">.env.local</code> ثم أعد تشغيل السيرفر.
            </p>
          )}
        </div>
      </div>
    </main>
  );
}
