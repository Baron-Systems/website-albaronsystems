"use client";

import { useCallback, useEffect, useMemo, useState } from "react";

export interface GalleryItem {
  id: number;
  src: string;
  title: string;
  category: string;
}

export default function GalleryGrid({ items, allLabel }: { items: GalleryItem[]; allLabel: React.ReactNode }) {
  const categories = useMemo(
    () => Array.from(new Set(items.map((i) => i.category).filter(Boolean))),
    [items]
  );
  const [filter, setFilter] = useState<string | null>(null);
  const visible = filter ? items.filter((i) => i.category === filter) : items;
  const [open, setOpen] = useState<number | null>(null);

  const close = useCallback(() => setOpen(null), []);
  const step = useCallback(
    (delta: number) => setOpen((cur) => (cur === null ? cur : (cur + delta + visible.length) % visible.length)),
    [visible.length]
  );

  useEffect(() => {
    if (open === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      // RTL: left arrow moves forward, right arrow moves back.
      if (e.key === "ArrowLeft") step(1);
      if (e.key === "ArrowRight") step(-1);
    };
    document.addEventListener("keydown", onKey);
    const overflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = overflow;
    };
  }, [open, close, step]);

  const current = open !== null ? visible[open] : null;

  return (
    <>
      {categories.length > 1 && (
        <div className="mb-10 flex flex-wrap gap-2" role="tablist">
          {[null, ...categories].map((c) => {
            const active = filter === c;
            return (
              <button
                key={c ?? "__all"}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setFilter(c)}
                className={`rounded-full px-5 py-2 text-sm font-semibold transition ${
                  active ? "bg-navy text-white" : "border border-navy/15 text-navy/70 hover:border-gold hover:text-gold-dark"
                }`}
              >
                {c ?? allLabel}
              </button>
            );
          })}
        </div>
      )}

      <div className="columns-1 gap-5 sm:columns-2 lg:columns-3 [&>*]:mb-5">
        {visible.map((item, i) => (
          <button
            key={item.id}
            type="button"
            onClick={() => setOpen(i)}
            className="group relative block w-full break-inside-avoid overflow-hidden rounded-2xl bg-navy/5 text-start shadow-sm shadow-navy/5 focus:outline-none focus-visible:ring-4 focus-visible:ring-gold/40"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={item.src}
              alt={item.title}
              loading="lazy"
              className="h-auto w-full transition-transform duration-500 group-hover:scale-[1.03]"
            />
            {(item.title || item.category) && (
              <span className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-navy/85 via-navy/30 to-transparent p-5 pt-12 opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-focus-visible:opacity-100">
                {item.category && <span className="block text-[11px] font-bold tracking-wide text-gold">{item.category}</span>}
                {item.title && <span className="mt-1 block font-bold text-white">{item.title}</span>}
              </span>
            )}
          </button>
        ))}
      </div>

      {current && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={current.title || "صورة"}
          className="fixed inset-0 z-[100] flex items-center justify-center bg-navy-dark/95 p-4 backdrop-blur-sm animate-fade-in"
          onClick={close}
        >
          <button
            type="button"
            onClick={close}
            aria-label="إغلاق"
            className="absolute left-4 top-4 flex h-11 w-11 items-center justify-center rounded-full bg-white/10 text-xl text-white hover:bg-white/20"
          >
            ✕
          </button>
          {visible.length > 1 && (
            <>
              <button
                type="button"
                aria-label="السابق"
                onClick={(e) => { e.stopPropagation(); step(-1); }}
                className="absolute right-4 top-1/2 flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full bg-white/10 text-2xl text-white hover:bg-white/20"
              >
                →
              </button>
              <button
                type="button"
                aria-label="التالي"
                onClick={(e) => { e.stopPropagation(); step(1); }}
                className="absolute left-4 top-1/2 flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full bg-white/10 text-2xl text-white hover:bg-white/20"
              >
                ←
              </button>
            </>
          )}
          <figure className="flex max-h-full max-w-6xl flex-col items-center" onClick={(e) => e.stopPropagation()}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={current.src} alt={current.title} className="max-h-[80vh] w-auto rounded-xl object-contain" />
            <figcaption className="mt-4 text-center">
              {current.title && <span className="block font-bold text-white">{current.title}</span>}
              <span className="mt-1 block text-xs text-white/50" dir="ltr">
                {open! + 1} / {visible.length}
              </span>
            </figcaption>
          </figure>
        </div>
      )}
    </>
  );
}
