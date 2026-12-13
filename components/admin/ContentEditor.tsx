"use client";

import React, { useActionState, useEffect, useState } from "react";
import { saveContent, uploadContentImage, type SaveState } from "@/app/admin/actions";
import { MAX_IMAGE_BYTES } from "@/lib/entries/config";
import type { Field, Schema } from "@/lib/content/schema";
import { isFlatGroup } from "@/lib/content/schema";

type Plain = Record<string, unknown>;
type Path = (string | number)[];

function getIn(obj: unknown, path: Path): unknown {
  return path.reduce<unknown>((acc, k) => (acc == null ? undefined : (acc as Plain)[k as string]), obj);
}

function setIn(obj: unknown, path: Path, value: unknown): unknown {
  if (path.length === 0) return value;
  const [head, ...rest] = path;
  if (Array.isArray(obj)) {
    const copy = obj.slice();
    copy[head as number] = setIn(copy[head as number], rest, value);
    return copy;
  }
  const base = (obj ?? {}) as Plain;
  return { ...base, [head]: setIn(base[head as string], rest, value) };
}

function emptyFrom(fields: Field[]): Plain {
  const out: Plain = {};
  for (const f of fields) {
    if (f.kind === "group" && isFlatGroup(f)) Object.assign(out, emptyFrom(f.fields));
    else if (f.kind === "text") out[f.key] = "";
    else if (f.kind === "toggle") out[f.key] = false;
    else if (f.kind === "image") out[f.key] = { src: "", alt: "" };
    else if (f.kind === "list" || f.kind === "repeat") out[f.key] = [];
    else if (f.kind === "group") out[f.key] = emptyFrom(f.fields);
  }
  return out;
}

function move<T>(arr: T[], from: number, to: number): T[] {
  if (to < 0 || to >= arr.length) return arr;
  const copy = arr.slice();
  const [item] = copy.splice(from, 1);
  copy.splice(to, 0, item);
  return copy;
}

/* ───────────── Field renderers ───────────── */

interface FieldProps {
  field: Field;
  value: unknown;
  path: Path;
  onChange: (path: Path, value: unknown) => void;
}

const inputClass =
  "w-full rounded-lg border border-navy/15 bg-white px-3.5 py-2.5 text-[15px] text-navy placeholder:text-navy/30 focus:border-gold focus:outline-none focus:ring-2 focus:ring-gold/20 transition";

function IconButton({
  label,
  onClick,
  disabled,
  children,
  danger,
}: {
  label: string;
  onClick: () => void;
  disabled?: boolean;
  children: React.ReactNode;
  danger?: boolean;
}) {
  return (
    <button
      type="button"
      aria-label={label}
      title={label}
      onClick={onClick}
      disabled={disabled}
      className={`w-8 h-8 shrink-0 inline-flex items-center justify-center rounded-md border text-sm transition disabled:opacity-30 disabled:pointer-events-none ${
        danger
          ? "border-red-200 text-red-600 hover:bg-red-50"
          : "border-navy/10 text-navy/60 hover:border-navy/30 hover:text-navy"
      }`}
    >
      {children}
    </button>
  );
}

function AddButton({ onClick, children }: { onClick: () => void; children: React.ReactNode }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="mt-2 inline-flex items-center gap-1.5 rounded-lg border border-dashed border-gold/60 px-3.5 py-2 text-sm font-semibold text-gold-dark hover:bg-gold/5 transition"
    >
      <span aria-hidden="true">+</span> {children}
    </button>
  );
}

function Label({ text, hint, htmlFor }: { text: string; hint?: string; htmlFor?: string }) {
  return (
    <div className="mb-1.5">
      <label htmlFor={htmlFor} className="block text-sm font-bold text-navy/80">
        {text}
      </label>
      {hint && <p className="mt-0.5 text-xs text-navy/45">{hint}</p>}
    </div>
  );
}

function TextField({ field, value, path, onChange }: FieldProps & { field: Extract<Field, { kind: "text" }> }) {
  const id = path.join(".");
  const v = typeof value === "string" ? value : "";
  const common = {
    id,
    value: v,
    dir: field.dir,
    maxLength: field.max,
    className: inputClass,
    onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => onChange(path, e.target.value),
  };
  return (
    <div>
      <Label text={field.label} hint={field.hint} htmlFor={id} />
      {field.multiline ? (
        <textarea {...common} rows={Math.min(8, Math.max(3, Math.ceil(v.length / 70)))} className={`${inputClass} leading-relaxed resize-y`} />
      ) : (
        <input type="text" {...common} />
      )}
      {field.max && v.length > field.max * 0.8 && (
        <p className="mt-1 text-xs text-navy/40" dir="ltr">
          {v.length} / {field.max}
        </p>
      )}
    </div>
  );
}

function ImageField({ field, value, path, onChange }: FieldProps & { field: Extract<Field, { kind: "image" }> }) {
  const id = path.join(".");
  const v = (value && typeof value === "object" ? value : {}) as { src?: string; alt?: string };
  const image = { src: v.src ?? "", alt: v.alt ?? "" };
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function upload(file: File) {
    setError(null);
    if (file.size > MAX_IMAGE_BYTES) return setError("حجم الصورة أكبر من 5 ميغابايت.");
    setBusy(true);
    const fd = new FormData();
    fd.append("image", file);
    try {
      const res = await uploadContentImage(fd);
      if (res.src) onChange(path, { ...image, src: res.src });
      else setError(res.error ?? "تعذّر رفع الصورة.");
    } catch {
      setError("تعذّر الاتصال بالسيرفر.");
    }
    setBusy(false);
  }

  return (
    <div>
      <Label text={field.label} htmlFor={`${id}-file`} />
      <div className="flex flex-col gap-3 sm:flex-row sm:items-start">
        {image.src ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={image.src} alt="" className="h-28 w-44 shrink-0 rounded-lg border border-navy/10 bg-navy/5 object-contain" />
        ) : (
          <div className="flex h-28 w-44 shrink-0 items-center justify-center rounded-lg border border-dashed border-navy/20 text-xs text-navy/40">بدون صورة</div>
        )}
        <div className="flex min-w-0 flex-1 flex-col gap-2">
          <label className={`inline-flex cursor-pointer items-center self-start rounded-lg border border-navy/15 bg-white px-3.5 py-2 text-sm font-bold text-navy transition hover:border-gold ${busy ? "pointer-events-none opacity-50" : ""}`}>
            {busy ? "جارٍ الرفع…" : "اختيار صورة جديدة"}
            <input
              id={`${id}-file`}
              type="file"
              accept="image/jpeg,image/png,image/webp,image/gif"
              className="sr-only"
              onChange={(e) => {
                const file = e.target.files?.[0];
                e.target.value = "";
                if (file) void upload(file);
              }}
            />
          </label>
          <input
            type="text"
            value={image.alt}
            maxLength={300}
            placeholder="وصف الصورة (لمحركات البحث وقارئات الشاشة)"
            aria-label={`${field.label}: وصف الصورة`}
            onChange={(e) => onChange(path, { ...image, alt: e.target.value })}
            className={inputClass}
          />
          <p className="text-xs text-navy/40">JPG أو PNG أو WebP أو GIF، حتى 5 ميغابايت. تظهر الصورة على الموقع بعد الحفظ.</p>
          {error && <p role="alert" className="text-xs font-bold text-red-600">{error}</p>}
        </div>
      </div>
    </div>
  );
}

function ToggleField({ field, value, path, onChange }: FieldProps & { field: Extract<Field, { kind: "toggle" }> }) {
  return (
    <label className="inline-flex items-center gap-2.5 cursor-pointer select-none text-sm font-semibold text-navy/75">
      <input
        type="checkbox"
        checked={value === true}
        onChange={(e) => onChange(path, e.target.checked)}
        className="w-4 h-4 accent-[#b38942]"
      />
      {field.label}
    </label>
  );
}

function ListField({ field, value, path, onChange }: FieldProps & { field: Extract<Field, { kind: "list" }> }) {
  const items = Array.isArray(value) ? (value as string[]) : [];
  const max = field.max ?? 40;
  return (
    <div>
      <Label text={field.label} hint={field.hint} />
      <div className="flex flex-col gap-2">
        {items.map((item, i) => (
          <div key={i} className="flex items-center gap-1.5">
            <span className="w-6 shrink-0 text-center text-xs font-bold text-navy/30">{i + 1}</span>
            <input
              type="text"
              value={item}
              aria-label={`${field.label} ${i + 1}`}
              onChange={(e) => onChange([...path, i], e.target.value)}
              className={inputClass}
            />
            <IconButton label="تحريك للأعلى" onClick={() => onChange(path, move(items, i, i - 1))} disabled={i === 0}>↑</IconButton>
            <IconButton label="تحريك للأسفل" onClick={() => onChange(path, move(items, i, i + 1))} disabled={i === items.length - 1}>↓</IconButton>
            <IconButton label="حذف" danger onClick={() => onChange(path, items.filter((_, j) => j !== i))}>✕</IconButton>
          </div>
        ))}
      </div>
      {items.length < max && <AddButton onClick={() => onChange(path, [...items, ""])}>إضافة عنصر</AddButton>}
    </div>
  );
}

function RepeatField({ field, value, path, onChange }: FieldProps & { field: Extract<Field, { kind: "repeat" }> }) {
  const items = Array.isArray(value) ? (value as Plain[]) : [];
  const max = field.max ?? 40;
  const min = field.min ?? 0;
  return (
    <div>
      <Label text={field.label} />
      <div className="flex flex-col gap-3">
        {items.map((item, i) => (
          <div key={i} className="rounded-xl border border-navy/10 bg-ivory/60 p-4">
            <div className="mb-3 flex items-center justify-between gap-2">
              <span className="text-xs font-extrabold tracking-wide text-gold-dark">
                {field.itemLabel} {i + 1}
              </span>
              {!field.fixed && (
                <div className="flex items-center gap-1.5">
                  <IconButton label="تحريك للأعلى" onClick={() => onChange(path, move(items, i, i - 1))} disabled={i === 0}>↑</IconButton>
                  <IconButton label="تحريك للأسفل" onClick={() => onChange(path, move(items, i, i + 1))} disabled={i === items.length - 1}>↓</IconButton>
                  <IconButton label="حذف" danger disabled={items.length <= min} onClick={() => onChange(path, items.filter((_, j) => j !== i))}>✕</IconButton>
                </div>
              )}
            </div>
            <Fields fields={field.fields} value={item} path={[...path, i]} onChange={onChange} />
          </div>
        ))}
      </div>
      {!field.fixed && items.length < max && (
        <AddButton onClick={() => onChange(path, [...items, emptyFrom(field.fields)])}>إضافة {field.itemLabel}</AddButton>
      )}
    </div>
  );
}

function Fields({ fields, value, path, onChange }: { fields: Field[]; value: unknown; path: Path; onChange: FieldProps["onChange"] }) {
  return (
    <div className="flex flex-col gap-5">
      {fields.map((f) => {
        if (f.kind === "group") {
          // Flat groups render their fields against the same object.
          const groupPath = isFlatGroup(f) ? path : [...path, f.key];
          return <Section key={f.key} title={f.label} fields={f.fields} value={getIn(value, isFlatGroup(f) ? [] : [f.key])} path={groupPath} onChange={onChange} nested />;
        }
        const childPath = [...path, f.key];
        const childValue = getIn(value, [f.key]);
        switch (f.kind) {
          case "text":
            return <TextField key={f.key} field={f} value={childValue} path={childPath} onChange={onChange} />;
          case "image":
            return <ImageField key={f.key} field={f} value={childValue} path={childPath} onChange={onChange} />;
          case "toggle":
            return <ToggleField key={f.key} field={f} value={childValue} path={childPath} onChange={onChange} />;
          case "list":
            return <ListField key={f.key} field={f} value={childValue} path={childPath} onChange={onChange} />;
          case "repeat":
            return <RepeatField key={f.key} field={f} value={childValue} path={childPath} onChange={onChange} />;
        }
      })}
    </div>
  );
}

function Section({
  title,
  fields,
  value,
  path,
  onChange,
  nested,
  defaultOpen,
}: {
  title: string;
  fields: Field[];
  value: unknown;
  path: Path;
  onChange: FieldProps["onChange"];
  nested?: boolean;
  defaultOpen?: boolean;
}) {
  const [open, setOpen] = useState(defaultOpen ?? !nested);
  return (
    <section className={nested ? "rounded-xl border border-navy/10" : "rounded-2xl border border-navy/10 bg-white shadow-sm shadow-navy/5"}>
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        className="flex w-full items-center justify-between gap-3 px-5 py-4 text-start"
      >
        <span className={nested ? "text-sm font-bold text-navy" : "text-base font-extrabold text-navy"}>{title}</span>
        <span aria-hidden="true" className={`text-gold transition-transform duration-200 ${open ? "rotate-45" : ""}`}>
          +
        </span>
      </button>
      {open && (
        <div className="border-t border-navy/5 px-5 pb-5 pt-4">
          <Fields fields={fields} value={value} path={path} onChange={onChange} />
        </div>
      )}
    </section>
  );
}

/* ───────────── Editor ───────────── */

export default function ContentEditor({
  docId,
  schema,
  initial,
  viewHref,
  updatedAt,
}: {
  docId: string;
  schema: Schema;
  initial: unknown;
  viewHref: string;
  updatedAt?: string;
}) {
  const [value, setValue] = useState<unknown>(initial);
  const [saved, setSaved] = useState(() => JSON.stringify(initial));
  const [lastSaved, setLastSaved] = useState(updatedAt);
  const dirty = JSON.stringify(value) !== saved;

  // The Server Action is passed directly so the form also works before JS loads.
  const [state, formAction, pending] = useActionState<SaveState, FormData>(saveContent, {});

  // When a new result arrives, adopt the server's sanitized copy as the saved state.
  const [handled, setHandled] = useState(state);
  if (state !== handled) {
    setHandled(state);
    if (state.ok && state.data !== undefined) {
      setValue(state.data);
      setSaved(JSON.stringify(state.data));
      setLastSaved(state.updatedAt);
    }
  }

  // Warn before leaving with unsaved edits.
  useEffect(() => {
    if (!dirty) return;
    const onBeforeUnload = (e: BeforeUnloadEvent) => e.preventDefault();
    window.addEventListener("beforeunload", onBeforeUnload);
    return () => window.removeEventListener("beforeunload", onBeforeUnload);
  }, [dirty]);

  const onChange = (path: Path, v: unknown) => setValue((cur: unknown) => setIn(cur, path, v));

  // Top-level groups become cards; loose top-level fields share one card.
  const looseFields = schema.filter((f) => f.kind !== "group");
  const groups = schema.filter((f): f is Extract<Field, { kind: "group" }> => f.kind === "group");

  return (
    <form action={formAction}>
      <input type="hidden" name="docId" value={docId} />
      <input type="hidden" name="payload" value={JSON.stringify(value)} />

      {/* Sticky action bar */}
      <div className="sticky top-0 z-20 -mx-4 mb-6 border-b border-navy/10 bg-ivory/95 px-4 py-3 backdrop-blur sm:-mx-8 sm:px-8">
        <div className="flex flex-wrap items-center gap-3">
          <button
            type="submit"
            name="intent"
            value="save"
            disabled={pending || !dirty}
            className="inline-flex h-10 items-center justify-center rounded-full bg-navy px-6 text-sm font-bold text-white transition hover:bg-navy-light disabled:cursor-not-allowed disabled:opacity-40"
          >
            {pending ? "جارٍ الحفظ…" : "حفظ ونشر"}
          </button>
          <a
            href={viewHref}
            target="_blank"
            rel="noopener"
            className="inline-flex h-10 items-center justify-center rounded-full border border-navy/20 px-5 text-sm font-semibold text-navy transition hover:border-gold hover:text-gold-dark"
          >
            عرض على الموقع ↗
          </a>
          <button
            type="submit"
            name="intent"
            value="reset"
            disabled={pending}
            onClick={(e) => {
              if (!confirm("استعادة النص الأصلي؟ سيتم حذف كل التعديلات المحفوظة لهذه الصفحة.")) e.preventDefault();
            }}
            className="ms-auto text-xs font-semibold text-navy/45 underline-offset-4 hover:text-red-600 hover:underline disabled:opacity-40"
          >
            استعادة النص الأصلي
          </button>
        </div>
        <div className="mt-2 min-h-5 text-xs" aria-live="polite">
          {dirty ? (
            <span className="font-semibold text-gold-dark">● تعديلات غير محفوظة</span>
          ) : state.error ? null : state.ok ? (
            <span className="font-semibold text-emerald-700">✓ {state.message}</span>
          ) : lastSaved ? (
            <span className="text-navy/45">آخر تعديل: {new Date(lastSaved).toLocaleString("ar")}</span>
          ) : (
            <span className="text-navy/45">يعرض الموقع النص الأصلي حاليًا.</span>
          )}
          {state.error && <span className="font-semibold text-red-600">{state.error}</span>}
        </div>
      </div>

      <div className="flex flex-col gap-4">
        {looseFields.length > 0 && (
          <div className="rounded-2xl border border-navy/10 bg-white p-5 shadow-sm shadow-navy/5">
            <Fields fields={looseFields} value={value} path={[]} onChange={onChange} />
          </div>
        )}
        {groups.map((g, i) => (
          <Section
            key={g.key}
            title={g.label}
            fields={g.fields}
            value={isFlatGroup(g) ? value : getIn(value, [g.key])}
            path={isFlatGroup(g) ? [] : [g.key]}
            onChange={onChange}
            defaultOpen={i === 0}
          />
        ))}
      </div>
    </form>
  );
}
