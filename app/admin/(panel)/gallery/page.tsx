import type { Metadata } from "next";
import GalleryManager from "@/components/admin/GalleryManager";
import { listEntries } from "@/lib/entries/store";

export const metadata: Metadata = { title: "المعرض" };

export default function GalleryAdmin() {
  const items = listEntries("gallery").filter((e) => e.image);
  return (
    <>
      <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold text-navy sm:text-3xl">المعرض</h1>
          <p className="mt-1 text-sm text-navy/55">{items.length} صورة · الأحدث أولًا</p>
        </div>
        <a href="/gallery" target="_blank" rel="noopener" className="text-sm font-semibold text-navy/60 hover:text-gold-dark">
          عرض المعرض ↗
        </a>
      </div>
      <GalleryManager items={items} />
    </>
  );
}
