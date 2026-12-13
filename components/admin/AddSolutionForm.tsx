"use client";

import { useActionState, useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { createSolution, type SolutionFormState } from "@/app/admin/solutions-actions";
import { slugify } from "@/lib/entries/config";

export default function AddSolutionForm() {
  const router = useRouter();
  const [state, formAction, pending] = useActionState<SolutionFormState, FormData>(createSolution, {});
  useEffect(() => {
    if (state.redirectTo) router.push(state.redirectTo);
  }, [state.redirectTo, router]);
  const [open, setOpen] = useState(false);
  const [name, setName] = useState("");
  const [slug, setSlug] = useState("");
  const preview = slugify(slug) || slugify(name);

  if (!open) {
    return (
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="mt-6 inline-flex h-10 items-center justify-center rounded-full bg-gold px-6 text-sm font-bold text-white transition hover:bg-gold-dark"
      >
        + إضافة حل
      </button>
    );
  }

  return (
    <form action={formAction} className="mt-6 rounded-2xl border border-gold/40 bg-white p-5 shadow-sm shadow-navy/5">
      <h2 className="mb-4 font-extrabold text-navy">حل جديد</h2>
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="sol-name" className="mb-1.5 block text-sm font-bold text-navy/80">اسم الحل</label>
          <input
            id="sol-name"
            name="name"
            required
            autoFocus
            maxLength={120}
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="w-full rounded-lg border border-navy/15 px-3.5 py-2.5 text-navy focus:border-gold focus:outline-none focus:ring-2 focus:ring-gold/20"
          />
        </div>
        <div>
          <label htmlFor="sol-slug" className="mb-1.5 block text-sm font-bold text-navy/80">الرابط (اختياري)</label>
          <input
            id="sol-slug"
            name="slug"
            dir="ltr"
            placeholder="cloud-services"
            value={slug}
            onChange={(e) => setSlug(e.target.value)}
            className="w-full rounded-lg border border-navy/15 px-3.5 py-2.5 text-navy focus:border-gold focus:outline-none focus:ring-2 focus:ring-gold/20"
          />
          <p className="mt-1 text-xs text-navy/45" dir="ltr">{preview ? `/solutions/${preview}` : "يُنشأ من الاسم"}</p>
        </div>
      </div>
      <p className="mt-3 text-xs text-navy/50">
        يُنشأ الحل بنص مبدئي وصفحة كاملة، ثم تنتقل مباشرة لتعديل نصوصه على الصفحة.
      </p>
      {state.error && <p role="alert" className="mt-3 text-sm font-semibold text-red-600">{state.error}</p>}
      <div className="mt-4 flex items-center gap-3">
        <button
          type="submit"
          disabled={pending}
          className="inline-flex h-10 items-center justify-center rounded-full bg-navy px-6 text-sm font-bold text-white transition hover:bg-navy-light disabled:opacity-50"
        >
          {pending ? "جارٍ الإنشاء…" : "إنشاء الحل"}
        </button>
        <button type="button" onClick={() => setOpen(false)} className="text-sm font-semibold text-navy/50 hover:text-navy">
          إلغاء
        </button>
      </div>
    </form>
  );
}
