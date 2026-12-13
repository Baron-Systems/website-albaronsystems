"use client";

import { useActionState, useEffect, useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { saveEntry, deleteEntryAction, type EntryFormState } from "@/app/admin/entries-actions";
import { LIMITS, MAX_IMAGE_BYTES, mediaUrl, slugify, type CollectionDef, type Entry } from "@/lib/entries/config";

const inputClass =
  "w-full rounded-lg border border-navy/15 bg-white px-3.5 py-2.5 text-[15px] text-navy placeholder:text-navy/30 focus:border-gold focus:outline-none focus:ring-2 focus:ring-gold/20 transition";

function Field({ label, hint, htmlFor, children }: { label: string; hint?: string; htmlFor: string; children: React.ReactNode }) {
  return (
    <div>
      <label htmlFor={htmlFor} className="mb-1.5 block text-sm font-bold text-navy/80">
        {label}
      </label>
      {children}
      {hint && <p className="mt-1 text-xs text-navy/45">{hint}</p>}
    </div>
  );
}

export default function EntryForm({
  collection,
  entry,
  justCreated,
}: {
  collection: CollectionDef;
  entry: Entry | null;
  justCreated?: boolean;
}) {
  const router = useRouter();
  const [state, formAction, pending] = useActionState<EntryFormState, FormData>(saveEntry, {});
  const [deleting, startDelete] = useTransition();
  useEffect(() => {
    if (state.redirectTo) router.push(state.redirectTo);
  }, [state.redirectTo, router]);
  const [title, setTitle] = useState(entry?.title ?? "");
  const [slug, setSlug] = useState(entry?.slug ?? "");
  const [preview, setPreview] = useState<string | null>(entry?.image ? mediaUrl(entry.image) : null);
  const [fileError, setFileError] = useState<string | null>(null);
  const [removeImage, setRemoveImage] = useState(false);
  const [dirty, setDirty] = useState(false);

  // A successful save clears the unsaved marker.
  const [handled, setHandled] = useState(state);
  if (state !== handled) {
    setHandled(state);
    if (state.ok) setDirty(false);
  }

  useEffect(() => {
    if (!dirty) return;
    const onBeforeUnload = (e: BeforeUnloadEvent) => e.preventDefault();
    window.addEventListener("beforeunload", onBeforeUnload);
    return () => window.removeEventListener("beforeunload", onBeforeUnload);
  }, [dirty]);

  const publicUrl = entry ? `${collection.publicBase}/${encodeURIComponent(entry.slug)}` : null;
  const slugPreview = slug ? slugify(slug) : slugify(title);

  return (
    <form action={formAction} onChange={() => setDirty(true)} className="flex flex-col gap-5">
      <input type="hidden" name="type" value={collection.type} />
      {entry && <input type="hidden" name="id" value={entry.id} />}

      <div className="sticky top-0 z-20 -mx-4 border-b border-navy/10 bg-ivory/95 px-4 py-3 backdrop-blur sm:-mx-8 sm:px-8">
        <div className="flex flex-wrap items-center gap-3">
          <button
            type="submit"
            disabled={pending || Boolean(fileError)}
            className="inline-flex h-10 items-center justify-center rounded-full bg-navy px-6 text-sm font-bold text-white transition hover:bg-navy-light disabled:cursor-not-allowed disabled:opacity-40"
          >
            {pending ? "جارٍ الحفظ…" : entry ? "حفظ" : `إنشاء ${collection.singular}`}
          </button>
          {publicUrl && entry?.published && (
            <a
              href={publicUrl}
              target="_blank"
              rel="noopener"
              className="inline-flex h-10 items-center justify-center rounded-full border border-navy/20 px-5 text-sm font-semibold text-navy transition hover:border-gold hover:text-gold-dark"
            >
              عرض على الموقع ↗
            </a>
          )}
        </div>
        <div className="mt-2 min-h-5 text-xs" aria-live="polite">
          {state.error ? (
            <span className="font-semibold text-red-600">{state.error}</span>
          ) : dirty ? (
            <span className="font-semibold text-gold-dark">● تعديلات غير محفوظة</span>
          ) : state.ok ? (
            <span className="font-semibold text-emerald-700">✓ {state.message}</span>
          ) : justCreated ? (
            <span className="font-semibold text-emerald-700">✓ تم الإنشاء.</span>
          ) : null}
        </div>
      </div>

      <div className="grid gap-5 lg:grid-cols-[1fr_280px]">
        {/* Main column */}
        <div className="flex flex-col gap-5 rounded-2xl border border-navy/10 bg-white p-5 shadow-sm shadow-navy/5">
          <Field label="العنوان" htmlFor="title">
            <input
              id="title"
              name="title"
              required
              maxLength={LIMITS.title}
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className={`${inputClass} text-lg font-bold`}
            />
          </Field>
          <Field label="الملخص" htmlFor="excerpt" hint="يظهر في بطاقة القائمة وتحت العنوان وفي نتائج البحث.">
            <textarea id="excerpt" name="excerpt" rows={3} maxLength={LIMITS.excerpt} defaultValue={entry?.excerpt} className={`${inputClass} resize-y leading-relaxed`} />
          </Field>
          <Field
            label="النص"
            htmlFor="body"
            hint="سطر فارغ = فقرة جديدة · «## » عنوان · «### » عنوان فرعي · «- » نقطة في قائمة · «> » اقتباس"
          >
            <textarea id="body" name="body" rows={18} maxLength={LIMITS.body} defaultValue={entry?.body} className={`${inputClass} resize-y leading-[1.9]`} />
          </Field>
        </div>

        {/* Side column */}
        <div className="flex flex-col gap-5">
          <div className="flex flex-col gap-4 rounded-2xl border border-navy/10 bg-white p-5 shadow-sm shadow-navy/5">
            <label className="flex cursor-pointer items-center gap-2.5 text-sm font-bold text-navy">
              <input type="checkbox" name="published" defaultChecked={entry ? entry.published : true} className="h-4 w-4 accent-[#b38942]" />
              منشور على الموقع
            </label>
            <Field label="التاريخ" htmlFor="date">
              <input id="date" name="date" type="date" required defaultValue={entry?.date ?? new Date().toISOString().slice(0, 10)} className={inputClass} dir="ltr" />
            </Field>
            <Field label="التصنيف" htmlFor="category" hint="اختياري، مثل: مشاريع، شراكات.">
              <input id="category" name="category" maxLength={LIMITS.category} defaultValue={entry?.category} className={inputClass} />
            </Field>
            <Field label="الرابط" htmlFor="slug" hint={slugPreview ? `${collection.publicBase}/${slugPreview}` : "يُنشأ تلقائيًا من العنوان."}>
              <input id="slug" name="slug" value={slug} onChange={(e) => setSlug(e.target.value)} placeholder="تلقائي" className={inputClass} />
            </Field>
          </div>

          <div className="flex flex-col gap-3 rounded-2xl border border-navy/10 bg-white p-5 shadow-sm shadow-navy/5">
            <span className="text-sm font-bold text-navy/80">صورة الغلاف</span>
            {preview && !removeImage && (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={preview} alt="" className="aspect-[16/10] w-full rounded-lg object-cover" />
            )}
            <input
              type="file"
              name="image"
              accept="image/jpeg,image/png,image/webp,image/gif"
              aria-label="اختيار صورة الغلاف"
              onChange={(e) => {
                const f = e.target.files?.[0];
                setRemoveImage(false);
                if (!f) return setFileError(null);
                if (f.size > MAX_IMAGE_BYTES) {
                  setFileError("حجم الصورة أكبر من 5 ميغابايت.");
                  return;
                }
                setFileError(null);
                setPreview(URL.createObjectURL(f));
              }}
              className="text-xs text-navy/60 file:me-3 file:rounded-full file:border-0 file:bg-navy/5 file:px-4 file:py-2 file:text-xs file:font-bold file:text-navy hover:file:bg-navy/10"
            />
            {fileError && <span className="text-xs font-semibold text-red-600">{fileError}</span>}
            <span className="text-xs text-navy/45">JPG أو PNG أو WebP أو GIF، حتى 5 ميغابايت.</span>
            {entry?.image && (
              <label className="flex cursor-pointer items-center gap-2 text-xs font-semibold text-navy/60">
                <input type="checkbox" name="removeImage" checked={removeImage} onChange={(e) => setRemoveImage(e.target.checked)} className="accent-[#b38942]" />
                إزالة الصورة الحالية
              </label>
            )}
          </div>

          {entry && (
            <button
              type="button"
              disabled={deleting}
              onClick={() => {
                if (!confirm(`حذف هذا ال${collection.singular} نهائيًا؟`)) return;
                const fd = new FormData();
                fd.append("id", String(entry.id));
                startDelete(async () => {
                  await deleteEntryAction(fd);
                  router.push(collection.adminBase);
                });
              }}
              className="self-start text-xs font-semibold text-red-600/80 underline-offset-4 hover:text-red-600 hover:underline disabled:opacity-50"
            >
              {deleting ? "جارٍ الحذف…" : `حذف ال${collection.singular}`}
            </button>
          )}
        </div>
      </div>
    </form>
  );
}
