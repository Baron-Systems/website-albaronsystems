"use client";

/* Inline ("on the page") editing.
   Outside an <EditProvider> every helper here renders exactly what the site
   rendered before (plain text, no wrappers), so the public pages are unchanged.
   Inside one, text becomes editable in place and lists get add/move/remove
   controls; "Publish" sends each changed document through saveContent, the
   same validated Server Action the form editor uses. */

import { createContext, useCallback, useContext, useEffect, useLayoutEffect, useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { saveContent, uploadContentImage } from "@/app/admin/actions";
import { MAX_IMAGE_BYTES } from "@/lib/entries/config";
import type { ImageRef } from "@/lib/content/types";

type Docs = Record<string, unknown>;
type Path = (string | number)[];

interface EditApi {
  draft: Docs;
  set: (doc: string, path: Path, value: unknown) => void;
}

const EditCtx = createContext<EditApi | null>(null);
const ScopeCtx = createContext<string | null>(null);

function parsePath(path: string): Path {
  return path === "" ? [] : path.split(".").map((p) => (/^\d+$/.test(p) ? Number(p) : p));
}

function getIn(obj: unknown, path: Path): unknown {
  return path.reduce<unknown>((acc, k) => (acc == null ? undefined : (acc as Record<string, unknown>)[k as string]), obj);
}

function setIn(obj: unknown, path: Path, value: unknown): unknown {
  if (path.length === 0) return value;
  const [head, ...rest] = path;
  if (Array.isArray(obj)) {
    const copy = obj.slice();
    copy[head as number] = setIn(copy[head as number], rest, value);
    return copy;
  }
  const base = (obj ?? {}) as Record<string, unknown>;
  return { ...base, [head]: setIn(base[head as string], rest, value) };
}

/* ───────────── Public helpers (safe outside edit mode) ───────────── */

/** Which document the editable text below belongs to. */
export function EditScope({ doc, children }: { doc: string; children: React.ReactNode }) {
  return <ScopeCtx.Provider value={doc}>{children}</ScopeCtx.Provider>;
}

export function useIsEditing(): boolean {
  return useContext(EditCtx) !== null;
}

/** In edit mode, the live draft of `path`; otherwise `value` unchanged. */
export function useDraft<T>(value: T, path: string, doc?: string): T {
  const ctx = useContext(EditCtx);
  const scope = useContext(ScopeCtx);
  const d = doc ?? scope;
  if (!ctx || !d || ctx.draft[d] === undefined) return value;
  const v = getIn(ctx.draft[d], parsePath(path));
  return (v === undefined ? value : v) as T;
}

/** Editable text. Renders `children` as-is outside edit mode. */
export function E({
  path,
  children,
  doc,
  multiline,
  placeholder = "اكتب هنا…",
}: {
  path: string;
  children: string;
  doc?: string;
  multiline?: boolean;
  placeholder?: string;
}) {
  const ctx = useContext(EditCtx);
  const scope = useContext(ScopeCtx);
  const d = doc ?? scope;
  if (!ctx || !d || ctx.draft[d] === undefined) return <>{children}</>;
  return <EditableText api={ctx} doc={d} path={path} fallback={children} multiline={multiline} placeholder={placeholder} />;
}

function EditableText({
  api,
  doc,
  path,
  fallback,
  multiline,
  placeholder,
}: {
  api: EditApi;
  doc: string;
  path: string;
  fallback: string;
  multiline?: boolean;
  placeholder: string;
}) {
  const parts = useMemo(() => parsePath(path), [path]);
  const stored = getIn(api.draft[doc], parts);
  const value = typeof stored === "string" ? stored : fallback;
  const ref = useRef<HTMLSpanElement>(null);

  // The DOM owns the text while typing; only push outside changes (undo, publish).
  useLayoutEffect(() => {
    const el = ref.current;
    if (el && el.innerText !== value) el.innerText = value;
  }, [value]);

  return (
    <span
      ref={ref}
      data-editable=""
      data-placeholder={placeholder}
      contentEditable="plaintext-only"
      suppressContentEditableWarning
      role="textbox"
      aria-multiline={multiline ? true : undefined}
      tabIndex={0}
      onInput={(e) => api.set(doc, parts, e.currentTarget.innerText.replace(/ /g, " "))}
      onKeyDown={(e) => {
        if (e.key === "Enter" && !multiline) {
          e.preventDefault();
          e.currentTarget.blur();
        }
        if (e.key === "Escape") e.currentTarget.blur();
      }}
      onPaste={(e) => {
        // Always paste plain text (no formatting, no HTML).
        e.preventDefault();
        let text = e.clipboardData.getData("text/plain");
        if (!multiline) text = text.replace(/\s*\n\s*/g, " ");
        document.execCommand("insertText", false, text);
      }}
    />
  );
}

/** An image that can be replaced in edit mode. Outside it, a plain <img>. */
export function EImage({
  path,
  image,
  original,
  className,
  doc,
}: {
  path: string;
  image: ImageRef;
  /** The image shipped with the site, offered as "restore original". */
  original?: string;
  className?: string;
  doc?: string;
}) {
  const ctx = useContext(EditCtx);
  const scope = useContext(ScopeCtx);
  const d = doc ?? scope;
  // eslint-disable-next-line @next/next/no-img-element
  const img = <img src={image.src} alt={image.alt} draggable={false} className={className} />;
  if (!ctx || !d || ctx.draft[d] === undefined) return img;
  return <EditableImage api={ctx} doc={d} path={path} image={image} original={original} img={img} />;
}

function EditableImage({
  api,
  doc,
  path,
  image,
  original,
  img,
}: {
  api: EditApi;
  doc: string;
  path: string;
  image: ImageRef;
  original?: string;
  img: React.ReactElement;
}) {
  const parts = useMemo(() => parsePath(path), [path]);
  const fileRef = useRef<HTMLInputElement>(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function upload(file: File) {
    setError(null);
    if (file.size > MAX_IMAGE_BYTES) {
      setError("حجم الصورة أكبر من 5 ميغابايت.");
      return;
    }
    setBusy(true);
    const fd = new FormData();
    fd.append("image", file);
    try {
      const res = await uploadContentImage(fd);
      if (res.src) api.set(doc, parts, { ...image, src: res.src });
      else setError(res.error ?? "تعذّر رفع الصورة.");
    } catch {
      setError("تعذّر الاتصال بالسيرفر.");
    }
    setBusy(false);
  }

  const pill =
    "inline-flex h-8 items-center gap-1.5 rounded-full px-3.5 text-xs font-bold shadow-lg transition disabled:opacity-50";
  return (
    <span className="group/img relative block">
      {img}
      <span
        data-edit-ui=""
        contentEditable={false}
        className="pointer-events-none absolute inset-0 z-20 flex flex-col items-center justify-center gap-2 rounded-[inherit] p-3 font-sans text-base font-normal leading-none tracking-normal outline-2 outline-dashed outline-gold/0 transition group-hover/img:bg-navy-dark/35 group-hover/img:outline-gold/70"
      >
        <span className="pointer-events-auto flex flex-wrap items-center justify-center gap-2">
          <button
            type="button"
            disabled={busy}
            onClick={() => fileRef.current?.click()}
            className={`${pill} bg-gold text-white hover:bg-gold-light`}
          >
            {busy ? "جارٍ الرفع…" : "🖼 تغيير الصورة"}
          </button>
          {original && image.src !== original && (
            <button
              type="button"
              disabled={busy}
              onClick={() => api.set(doc, parts, { ...image, src: original })}
              className={`${pill} bg-white/95 text-navy hover:bg-white`}
            >
              الصورة الأصلية
            </button>
          )}
        </span>
        <input
          type="text"
          value={image.alt}
          maxLength={300}
          onChange={(e) => api.set(doc, parts, { ...image, alt: e.target.value })}
          placeholder="وصف الصورة (لمحركات البحث وقارئات الشاشة)"
          aria-label="وصف الصورة"
          className="pointer-events-auto w-full max-w-md rounded-full border-0 bg-white/95 px-4 py-2 text-center text-xs text-navy opacity-0 shadow-lg transition placeholder:text-navy/40 focus:opacity-100 focus:outline-none focus:ring-2 focus:ring-gold group-hover/img:opacity-100"
        />
        {error && (
          <span role="alert" className="pointer-events-auto rounded-full bg-red-600 px-3 py-1.5 text-xs font-bold text-white shadow-lg">
            {error}
          </span>
        )}
        <input
          ref={fileRef}
          type="file"
          accept="image/jpeg,image/png,image/webp,image/gif"
          hidden
          onChange={(e) => {
            const file = e.target.files?.[0];
            e.target.value = "";
            if (file) void upload(file);
          }}
        />
      </span>
    </span>
  );
}

/** Move / remove controls for one list item (edit mode only). */
export function ItemTools({
  path,
  index,
  count,
  min = 0,
  toggle,
}: {
  path: string;
  index: number;
  count: number;
  min?: number;
  /** Optional on/off switch for a boolean field of the item, e.g. "accent". */
  toggle?: { key: string; label: string };
}) {
  const ctx = useContext(EditCtx);
  const scope = useContext(ScopeCtx);
  if (!ctx || !scope || ctx.draft[scope] === undefined) return null;
  const parts = parsePath(path);
  const list = (getIn(ctx.draft[scope], parts) as unknown[]) ?? [];
  const update = (next: unknown[]) => ctx.set(scope, parts, next);
  const move = (to: number) => {
    if (to < 0 || to >= list.length) return;
    const copy = list.slice();
    const [item] = copy.splice(index, 1);
    copy.splice(to, 0, item);
    update(copy);
  };
  const btn =
    "flex h-6 w-6 items-center justify-center rounded-full text-[11px] text-white/80 hover:bg-white/15 hover:text-white disabled:opacity-25";
  const item = list[index] as Record<string, unknown> | undefined;
  const on = toggle ? item?.[toggle.key] === true : false;
  return (
    <span
      data-edit-ui=""
      contentEditable={false}
      className="absolute -top-3 left-0 z-20 inline-flex items-center gap-0.5 rounded-full bg-navy px-1 py-0.5 text-start font-sans text-base font-normal leading-none tracking-normal shadow-lg ring-1 ring-white/10"
    >
      {toggle && (
        <button
          type="button"
          aria-pressed={on}
          onClick={() => update(list.map((it, i) => (i === index ? { ...(it as object), [toggle.key]: !on } : it)))}
          className={`h-6 rounded-full px-2 text-[10px] font-bold ${on ? "bg-gold text-white" : "text-white/70 hover:bg-white/15"}`}
        >
          {toggle.label}
        </button>
      )}
      <button type="button" className={btn} aria-label="تحريك للأمام" disabled={index === 0} onClick={() => move(index - 1)}>→</button>
      <button type="button" className={btn} aria-label="تحريك للخلف" disabled={index === count - 1} onClick={() => move(index + 1)}>←</button>
      <button
        type="button"
        className={`${btn} hover:!bg-red-500`}
        aria-label="حذف"
        disabled={count <= min}
        onClick={() => update(list.filter((_, i) => i !== index))}
      >
        ✕
      </button>
    </span>
  );
}

/** "+ Add" button at the end of a list (edit mode only). */
export function AddItem({ path, template, label = "إضافة", max = 40, tone = "light" }: { path: string; template: unknown; label?: string; max?: number; tone?: "light" | "dark" }) {
  const ctx = useContext(EditCtx);
  const scope = useContext(ScopeCtx);
  if (!ctx || !scope || ctx.draft[scope] === undefined) return null;
  const parts = parsePath(path);
  const list = (getIn(ctx.draft[scope], parts) as unknown[]) ?? [];
  if (list.length >= max) return null;
  return (
    <button
      type="button"
      data-edit-ui=""
      onClick={() => ctx.set(scope, parts, [...list, structuredClone(template)])}
      className={`inline-flex items-center gap-1.5 self-start rounded-full border border-dashed px-4 py-1.5 text-xs font-bold transition ${
        tone === "dark" ? "border-gold/60 text-gold hover:bg-gold/10" : "border-gold text-gold-dark hover:bg-gold/10"
      }`}
    >
      + {label}
    </button>
  );
}

/** Button that sets a field to a fixed value, e.g. add or remove an optional block. */
export function SetValue({ path, value, label, tone = "light" }: { path: string; value: unknown; label: string; tone?: "light" | "dark" }) {
  const ctx = useContext(EditCtx);
  const scope = useContext(ScopeCtx);
  if (!ctx || !scope || ctx.draft[scope] === undefined) return null;
  return (
    <button
      type="button"
      data-edit-ui=""
      onClick={() => ctx.set(scope, parsePath(path), structuredClone(value))}
      className={`inline-flex items-center gap-1.5 rounded-full border border-dashed px-4 py-1.5 text-xs font-bold transition ${
        tone === "dark" ? "border-gold/60 text-gold hover:bg-gold/10" : "border-gold text-gold-dark hover:bg-gold/10"
      }`}
    >
      {label}
    </button>
  );
}

/* ───────────── Provider + toolbar ───────────── */

export interface EditPageLink {
  href: string;
  label: string;
}

export function EditProvider({
  docs,
  pages,
  currentHref,
  viewHref,
  children,
}: {
  docs: Docs;
  pages: EditPageLink[];
  currentHref: string;
  viewHref: string;
  children: React.ReactNode;
}) {
  const router = useRouter();
  const [base, setBase] = useState<Docs>(docs);
  const [draft, setDraft] = useState<Docs>(docs);
  const [publishing, setPublishing] = useState(false);
  const [notice, setNotice] = useState<{ tone: "ok" | "error"; text: string } | null>(null);

  const set = useCallback((doc: string, path: Path, value: unknown) => {
    setDraft((cur) => ({ ...cur, [doc]: setIn(cur[doc], path, value) }));
    setNotice(null);
  }, []);
  const api = useMemo(() => ({ draft, set }), [draft, set]);

  const dirtyDocs = Object.keys(draft).filter((k) => JSON.stringify(draft[k]) !== JSON.stringify(base[k]));
  const dirty = dirtyDocs.length > 0;

  // Edit mode: show scroll-revealed content immediately (new items included).
  useEffect(() => {
    document.documentElement.classList.add("edit-mode");
    return () => document.documentElement.classList.remove("edit-mode");
  }, []);

  // Links on the page must not navigate away while editing.
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const target = e.target as Element | null;
      const link = target?.closest("a");
      if (link && !link.closest("[data-edit-ui]")) e.preventDefault();
    };
    document.addEventListener("click", onClick, true);
    return () => document.removeEventListener("click", onClick, true);
  }, []);

  useEffect(() => {
    if (!dirty) return;
    const onBeforeUnload = (e: BeforeUnloadEvent) => e.preventDefault();
    window.addEventListener("beforeunload", onBeforeUnload);
    return () => window.removeEventListener("beforeunload", onBeforeUnload);
  }, [dirty]);

  async function publish() {
    setPublishing(true);
    setNotice(null);
    const nextBase = { ...base };
    const nextDraft = { ...draft };
    const errors: string[] = [];
    for (const doc of dirtyDocs) {
      const fd = new FormData();
      fd.append("docId", doc);
      fd.append("intent", "save");
      fd.append("payload", JSON.stringify(draft[doc]));
      try {
        const res = await saveContent({}, fd);
        if (res.ok && res.data !== undefined) {
          // Keep computed fields (e.g. a solution's number) that the server does not store.
          const merged = { ...(draft[doc] as object), ...(res.data as object) };
          nextBase[doc] = merged;
          nextDraft[doc] = merged;
        } else {
          errors.push(res.error ?? "تعذّر الحفظ.");
        }
      } catch {
        errors.push("تعذّر الاتصال بالسيرفر.");
      }
    }
    setBase(nextBase);
    setDraft(nextDraft);
    setPublishing(false);
    setNotice(errors.length ? { tone: "error", text: errors.join(" ") } : { tone: "ok", text: "تم النشر على الموقع." });
    router.refresh();
  }

  function discard() {
    if (!confirm("التراجع عن كل التعديلات غير المنشورة؟")) return;
    setDraft(base);
    setNotice(null);
  }

  function go(href: string) {
    if (href === currentHref) return;
    if (dirty && !confirm("لديك تعديلات غير منشورة ستضيع. متابعة؟")) return;
    router.push(href);
  }

  return (
    <EditCtx.Provider value={api}>
      {children}

      <div
        data-edit-ui=""
        className="fixed inset-x-0 bottom-4 z-[90] flex justify-center px-3 pointer-events-none"
      >
        <div className="pointer-events-auto flex max-w-full flex-wrap items-center gap-2 rounded-2xl border border-white/10 bg-navy-dark/95 p-2 pe-3 text-white shadow-2xl shadow-navy-dark/40 backdrop-blur-xl sm:flex-nowrap sm:rounded-full">
          <a
            href="/admin"
            className="inline-flex h-9 items-center gap-2 rounded-full px-3 text-xs font-bold text-white/70 transition hover:bg-white/10 hover:text-white"
          >
            <span aria-hidden="true">→</span> اللوحة
          </a>
          <span className="hidden h-5 w-px bg-white/15 sm:block" />
          <label className="sr-only" htmlFor="edit-page-switch">الصفحة</label>
          <select
            id="edit-page-switch"
            value={currentHref}
            onChange={(e) => go(e.target.value)}
            className="h-9 max-w-[180px] cursor-pointer truncate rounded-full border-0 bg-white/10 px-3 text-xs font-bold text-white focus:outline-none focus:ring-2 focus:ring-gold/50"
          >
            {pages.map((p) => (
              <option key={p.href} value={p.href} className="text-navy">
                {p.label}
              </option>
            ))}
          </select>

          <span className="min-w-0 px-2 text-xs" aria-live="polite">
            {notice ? (
              <span className={notice.tone === "ok" ? "font-bold text-emerald-300" : "font-bold text-red-300"}>
                {notice.tone === "ok" ? "✓ " : ""}
                {notice.text}
              </span>
            ) : dirty ? (
              <span className="font-bold text-gold">● تعديلات غير منشورة</span>
            ) : (
              <span className="text-white/55">اضغط على أي نص لتعديله</span>
            )}
          </span>

          <a
            href={viewHref}
            target="_blank"
            rel="noopener"
            className="hidden h-9 items-center rounded-full px-3 text-xs font-semibold text-white/60 transition hover:bg-white/10 hover:text-white md:inline-flex"
          >
            معاينة ↗
          </a>
          {dirty && (
            <button
              type="button"
              onClick={discard}
              disabled={publishing}
              className="h-9 rounded-full px-3 text-xs font-semibold text-white/60 transition hover:bg-white/10 hover:text-white disabled:opacity-40"
            >
              تراجع
            </button>
          )}
          <button
            type="button"
            onClick={publish}
            disabled={!dirty || publishing}
            className="h-9 rounded-full bg-gold px-5 text-xs font-extrabold text-white transition hover:bg-gold-light disabled:cursor-not-allowed disabled:bg-white/10 disabled:text-white/35"
          >
            {publishing ? "جارٍ النشر…" : "نشر"}
          </button>
        </div>
      </div>
    </EditCtx.Provider>
  );
}
