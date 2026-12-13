import type { Metadata } from "next";
import Link from "next/link";
import AddSolutionForm from "@/components/admin/AddSolutionForm";
import ConfirmButton from "@/components/admin/ConfirmButton";
import { deleteSolution, moveSolution, restoreDefaultSolutions } from "@/app/admin/solutions-actions";
import { docKeys, getSolutionList } from "@/lib/content";
import { listUpdates } from "@/lib/content/store";
import { isBuiltinSolution } from "@/lib/content/types";

export const metadata: Metadata = { title: "الحلول" };

export default function SolutionsAdmin() {
  const solutions = getSolutionList();
  const updates = listUpdates();
  const customized = Boolean(updates[docKeys.solutionOrder]);

  return (
    <>
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold text-navy sm:text-3xl">الحلول</h1>
          <p className="mt-1 text-sm text-navy/55">
            الترتيب هنا هو ترتيبها في الصفحة الرئيسية وقائمة الهيدر والفوتر، والرقم (01، 02…) يتبعه تلقائيًا.
          </p>
        </div>
      </div>

      <AddSolutionForm />

      <ul className="mt-6 divide-y divide-navy/5 overflow-hidden rounded-2xl border border-navy/10 bg-white">
        {solutions.map((s, i) => {
          const at = updates[docKeys.solution(s.slug)];
          return (
            <li key={s.slug} className="flex flex-wrap items-center gap-3 px-4 py-3 sm:flex-nowrap">
              <div className="flex shrink-0 flex-col">
                <form action={moveSolution}>
                  <input type="hidden" name="slug" value={s.slug} />
                  <input type="hidden" name="dir" value="up" />
                  <button disabled={i === 0} aria-label={`تحريك ${s.name} للأعلى`} className="px-1.5 text-xs text-navy/40 hover:text-navy disabled:opacity-20">▲</button>
                </form>
                <form action={moveSolution}>
                  <input type="hidden" name="slug" value={s.slug} />
                  <input type="hidden" name="dir" value="down" />
                  <button disabled={i === solutions.length - 1} aria-label={`تحريك ${s.name} للأسفل`} className="px-1.5 text-xs text-navy/40 hover:text-navy disabled:opacity-20">▼</button>
                </form>
              </div>
              <span className="w-7 shrink-0 text-sm font-bold text-gold" dir="ltr">{s.num}</span>
              <div className="min-w-0 flex-1">
                <span className="block truncate font-bold text-navy">{s.name}</span>
                <span className="mt-0.5 block truncate text-xs text-navy/45" dir="ltr">
                  /solutions/{s.slug}
                  {!isBuiltinSolution(s.slug) && " · مضاف"}
                  {at && ` · عُدّل ${new Date(at).toLocaleDateString("ar-u-nu-latn")}`}
                </span>
              </div>
              <div className="flex shrink-0 items-center gap-2">
                <Link
                  href={`/admin/edit/solutions/${encodeURIComponent(s.slug)}`}
                  className="inline-flex h-8 items-center rounded-full bg-navy px-4 text-xs font-bold text-white transition hover:bg-navy-light"
                >
                  تعديل على الصفحة
                </Link>
                <Link
                  href={`/admin/solutions/${encodeURIComponent(s.slug)}`}
                  className="inline-flex h-8 items-center rounded-full border border-navy/15 px-3 text-xs font-semibold text-navy/70 transition hover:border-gold hover:text-gold-dark"
                >
                  نموذج
                </Link>
                <form action={deleteSolution}>
                  <input type="hidden" name="slug" value={s.slug} />
                  <ConfirmButton
                    message={`حذف «${s.name}»؟ ستُحذف صفحته ومحتواه من الموقع.`}
                    className="inline-flex h-8 items-center rounded-full px-3 text-xs font-semibold text-red-600/70 transition hover:bg-red-50 hover:text-red-600"
                  >
                    حذف
                  </ConfirmButton>
                </form>
              </div>
            </li>
          );
        })}
        {solutions.length === 0 && <li className="px-6 py-12 text-center text-navy/50">لا توجد حلول. أضف حلًا من الأعلى.</li>}
      </ul>

      {customized && (
        <form action={restoreDefaultSolutions} className="mt-6">
          <ConfirmButton
            message="استعادة الحلول الست الأصلية بترتيبها الأصلي؟ ستُحذف الحلول المضافة، وتبقى تعديلاتك على الحلول الأصلية."
            className="text-xs font-semibold text-navy/45 underline-offset-4 hover:text-red-600 hover:underline"
          >
            استعادة قائمة الحلول الأصلية
          </ConfirmButton>
        </form>
      )}
    </>
  );
}
