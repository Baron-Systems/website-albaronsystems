"use client";

import { useActionState, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import {
  deleteEntryAction,
  updateGalleryItem,
  uploadGalleryImage,
  type EntryFormState,
} from "@/app/admin/entries-actions";
import { LIMITS, MAX_IMAGE_BYTES, mediaUrl, type Entry } from "@/lib/entries/config";

const inputClass =
  "w-full rounded-lg border border-navy/15 bg-white px-3 py-2 text-sm text-navy placeholder:text-navy/30 focus:border-gold focus:outline-none focus:ring-2 focus:ring-gold/20 transition";

function Uploader({ categories }: { categories: string[] }) {
  const router = useRouter();
  const fileRef = useRef<HTMLInputElement>(null);
  const [category, setCategory] = useState("");
  const [busy, setBusy] = useState(false);
  const [progress, setProgress] = useState<string | null>(null);
  const [errors, setErrors] = useState<string[]>([]);

  async function upload() {
    const files = Array.from(fileRef.current?.files ?? []);
    if (files.length === 0) return;
    setBusy(true);
    setErrors([]);
    const failed: string[] = [];
    // One request per image keeps each upload under the server's size limit.
    for (let i = 0; i < files.length; i++) {
      const f = files[i];
      setProgress(`جارٍ رفع ${i + 1} من ${files.length}…`);
      if (f.size > MAX_IMAGE_BYTES) {
        failed.push(`${f.name}: حجم الصورة أكبر من 5 ميغابايت.`);
        continue;
      }
      const fd = new FormData();
      fd.append("image", f);
      fd.append("category", category);
      fd.append("title", "");
      try {
        const res = await uploadGalleryImage(fd);
        if (res.error) failed.push(`${f.name}: ${res.error}`);
      } catch {
        failed.push(`${f.name}: تعذّر الرفع.`);
      }
    }
    setBusy(false);
    setProgress(failed.length ? null : `تم رفع ${files.length} صورة.`);
    setErrors(failed);
    if (fileRef.current) fileRef.current.value = "";
    router.refresh();
  }

  return (
    <div className="rounded-2xl border border-navy/10 bg-white p-5 shadow-sm shadow-navy/5">
      <h2 className="mb-4 font-extrabold text-navy">رفع صور جديدة</h2>
      <div className="grid gap-4 sm:grid-cols-[1fr_220px_auto] sm:items-end">
        <div>
          <label htmlFor="gallery-files" className="mb-1.5 block text-sm font-bold text-navy/80">
            الصور
          </label>
          <input
            id="gallery-files"
            ref={fileRef}
            type="file"
            multiple
            accept="image/jpeg,image/png,image/webp,image/gif"
            className="w-full text-xs text-navy/60 file:me-3 file:rounded-full file:border-0 file:bg-navy/5 file:px-4 file:py-2 file:text-xs file:font-bold file:text-navy hover:file:bg-navy/10"
          />
        </div>
        <div>
          <label htmlFor="gallery-category" className="mb-1.5 block text-sm font-bold text-navy/80">
            التصنيف (اختياري)
          </label>
          <input
            id="gallery-category"
            list="gallery-categories"
            value={category}
            maxLength={LIMITS.category}
            onChange={(e) => setCategory(e.target.value)}
            className={inputClass}
          />
          <datalist id="gallery-categories">
            {categories.map((c) => (
              <option key={c} value={c} />
            ))}
          </datalist>
        </div>
        <button
          type="button"
          onClick={upload}
          disabled={busy}
          className="inline-flex h-10 items-center justify-center rounded-full bg-gold px-6 text-sm font-bold text-white transition hover:bg-gold-dark disabled:opacity-50"
        >
          {busy ? "جارٍ الرفع…" : "رفع"}
        </button>
      </div>
      <p className="mt-2 text-xs text-navy/45">يمكن اختيار عدة صور مرة واحدة. JPG أو PNG أو WebP أو GIF، حتى 5 ميغابايت لكل صورة.</p>
      <div aria-live="polite" className="mt-2 text-xs">
        {progress && <p className="font-semibold text-emerald-700">{progress}</p>}
        {errors.map((e) => (
          <p key={e} className="font-semibold text-red-600">
            {e}
          </p>
        ))}
      </div>
    </div>
  );
}

function ItemCard({ item }: { item: Entry }) {
  const [state, formAction, pending] = useActionState<EntryFormState, FormData>(updateGalleryItem, {});
  return (
    <form action={formAction} className="flex flex-col overflow-hidden rounded-2xl border border-navy/10 bg-white shadow-sm shadow-navy/5">
      <input type="hidden" name="id" value={item.id} />
      <div className="relative aspect-[4/3] bg-navy/5">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={mediaUrl(item.image!)} alt="" className="h-full w-full object-cover" />
        {!item.published && (
          <span className="absolute right-2 top-2 rounded-full bg-navy/80 px-2.5 py-1 text-[11px] font-bold text-white">مخفية</span>
        )}
      </div>
      <div className="flex flex-col gap-2.5 p-4">
        <input name="title" defaultValue={item.title} maxLength={LIMITS.title} placeholder="وصف الصورة" aria-label="وصف الصورة" className={inputClass} />
        <input name="category" defaultValue={item.category} maxLength={LIMITS.category} placeholder="التصنيف" aria-label="التصنيف" list="gallery-categories" className={inputClass} />
        <input type="hidden" name="date" value={item.date} />
        <label className="flex cursor-pointer items-center gap-2 text-xs font-semibold text-navy/70">
          <input type="checkbox" name="published" defaultChecked={item.published} className="accent-[#b38942]" />
          ظاهرة في المعرض
        </label>
        <div className="mt-1 flex items-center gap-3">
          <button
            type="submit"
            disabled={pending}
            className="inline-flex h-8 items-center justify-center rounded-full bg-navy px-4 text-xs font-bold text-white transition hover:bg-navy-light disabled:opacity-50"
          >
            {pending ? "…" : "حفظ"}
          </button>
          <button
            type="submit"
            formAction={deleteEntryAction}
            onClick={(e) => {
              if (!confirm("حذف هذه الصورة نهائيًا؟")) e.preventDefault();
            }}
            className="text-xs font-semibold text-red-600/80 hover:text-red-600"
          >
            حذف
          </button>
          <span className="ms-auto text-[11px]" aria-live="polite">
            {state.error ? (
              <span className="font-semibold text-red-600">{state.error}</span>
            ) : state.ok ? (
              <span className="font-semibold text-emerald-700">✓ {state.message}</span>
            ) : null}
          </span>
        </div>
      </div>
    </form>
  );
}

export default function GalleryManager({ items }: { items: Entry[] }) {
  const categories = Array.from(new Set(items.map((i) => i.category).filter(Boolean)));
  return (
    <div className="flex flex-col gap-8">
      <Uploader categories={categories} />
      {items.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-navy/15 bg-white px-6 py-16 text-center text-navy/50">
          لا توجد صور بعد.
        </div>
      ) : (
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((item) => (
            <ItemCard key={item.id} item={item} />
          ))}
        </div>
      )}
    </div>
  );
}
