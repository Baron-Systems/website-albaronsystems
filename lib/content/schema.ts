/* Field schemas for every editable document.
   The same schema drives the admin form (labels, layout) and the server-side
   sanitizer, so saved data always has exactly the shape the site expects. */

export type Field =
  | {
      kind: "text";
      key: string;
      label: string;
      multiline?: boolean;
      hint?: string;
      dir?: "ltr" | "rtl";
      max?: number;
    }
  | { kind: "toggle"; key: string; label: string }
  /** { src, alt }: a file in /public or an upload under /media. */
  | { kind: "image"; key: string; label: string }
  | {
      kind: "list";
      key: string;
      label: string;
      hint?: string;
      min?: number;
      max?: number;
    }
  | { kind: "group"; key: string; label: string; fields: Field[] }
  | {
      kind: "repeat";
      key: string;
      label: string;
      itemLabel: string;
      fields: Field[];
      /** Fixed number of items: no add/remove (e.g. items tied to routes). */
      fixed?: boolean;
      min?: number;
      max?: number;
    };

export type Schema = Field[];

const TEXT_MAX = 2000;
const ALT_MAX = 300;

/* Accepted image sources: an upload (/media/<32 hex>.<ext>) or a raster file
   at the root of /public. Anything else falls back to the default image. */
const IMAGE_SRC_RE = /^\/(?:media\/[a-f0-9]{32}\.(?:jpg|png|webp|gif)|[A-Za-z0-9][A-Za-z0-9_-]*\.(?:png|jpe?g|webp|gif))$/;

export function isImageSrc(v: unknown): v is string {
  return typeof v === "string" && IMAGE_SRC_RE.test(v);
}
const LIST_MAX = 40;

/* ───────────── Schemas ───────────── */

export const contactSchema: Schema = [
  { kind: "text", key: "phone", label: "رقم الهاتف", dir: "ltr", max: 30, hint: "مع رمز الدولة، مثال: ‎+962791234567" },
  { kind: "text", key: "whatsapp", label: "رقم واتساب", dir: "ltr", max: 30, hint: "مع رمز الدولة، مثال: ‎+962791234567" },
  { kind: "text", key: "email", label: "البريد الإلكتروني", dir: "ltr", max: 200 },
];

const seoEntry = (label: string, key: string): Field => ({
  kind: "group",
  key,
  label,
  fields: [
    { kind: "text", key: "title", label: "عنوان الصفحة (Title)", max: 120, hint: "يفضّل أقل من 60 حرفًا" },
    { kind: "text", key: "description", label: "الوصف (Meta description)", multiline: true, max: 400, hint: "يفضّل بين 120 و160 حرفًا" },
  ],
});

export const seoSchema: Schema = [
  seoEntry("الصفحة الرئيسية", "home"),
  seoEntry("صفحة الأخبار", "news"),
  seoEntry("صفحة المقالات", "articles"),
  seoEntry("صفحة المعرض", "gallery"),
];

const listingFields = (extra: Field): Field[] => [
  { kind: "text", key: "kicker", label: "العنوان الصغير", dir: "ltr" },
  { kind: "text", key: "title", label: "العنوان" },
  { kind: "text", key: "lead", label: "النص التعريفي", multiline: true },
  { kind: "text", key: "empty", label: "نص عند عدم وجود محتوى" },
  extra,
];

export const mediaPagesSchema: Schema = [
  { kind: "group", key: "news", label: "صفحة الأخبار", fields: listingFields({ kind: "text", key: "readMore", label: "نص رابط «اقرأ الخبر»" }) },
  { kind: "group", key: "articles", label: "صفحة المقالات", fields: listingFields({ kind: "text", key: "readMore", label: "نص رابط «اقرأ المقال»" }) },
  { kind: "group", key: "gallery", label: "صفحة المعرض", fields: listingFields({ kind: "text", key: "allLabel", label: "اسم فلتر «الكل»" }) },
];

const kicker: Field = { kind: "text", key: "kicker", label: "العنوان الصغير", dir: "ltr" };
const title: Field = { kind: "text", key: "title", label: "العنوان" };
const text: Field = { kind: "text", key: "text", label: "النص", multiline: true };
const numTitleDesc: Field[] = [
  { kind: "text", key: "num", label: "الرقم", dir: "ltr", max: 10 },
  { kind: "text", key: "title", label: "العنوان" },
  { kind: "text", key: "desc", label: "الوصف", multiline: true },
];

export const homeSchema: Schema = [
  {
    kind: "group", key: "hero", label: "الواجهة الرئيسية (Hero)",
    fields: [
      { kind: "text", key: "kicker", label: "العنوان الصغير", dir: "ltr" },
      { kind: "text", key: "titleLine1", label: "العنوان — السطر الأول" },
      { kind: "text", key: "titleLine2", label: "العنوان — السطر الثاني" },
      { kind: "text", key: "lead", label: "النص التعريفي", multiline: true },
      { kind: "text", key: "primaryCta", label: "الزر الأساسي" },
      { kind: "text", key: "secondaryCta", label: "الزر الثانوي" },
    ],
  },
  {
    kind: "group", key: "solutions", label: "حلول البارون",
    fields: [
      title,
      { kind: "text", key: "lead", label: "النص التعريفي", multiline: true },
      { kind: "text", key: "moreLabel", label: "نص رابط «استكشف أكثر»" },
    ],
  },
  {
    kind: "group", key: "manage", label: "01 — أنظمة إدارة الأعمال",
    fields: [kicker, title, text, { kind: "list", key: "features", label: "المزايا" }, { kind: "image", key: "image", label: "الصورة" }],
  },
  {
    kind: "group", key: "build", label: "02 — الحلول المخصصة",
    fields: [
      kicker, title, text, { kind: "text", key: "highlight", label: "الجملة البارزة" },
      { kind: "image", key: "webImage", label: "صورة واجهة العميل" },
      { kind: "image", key: "dashboardImage", label: "صورة لوحة الإدارة" },
    ],
  },
  {
    kind: "group", key: "connect", label: "03 — المنصات الرقمية",
    fields: [kicker, title, text, { kind: "list", key: "items", label: "النقاط" }, { kind: "text", key: "highlight", label: "الجملة البارزة", multiline: true }, { kind: "image", key: "image", label: "الصورة" }],
  },
  {
    kind: "group", key: "equip", label: "04 — نقاط البيع والتجهيز",
    fields: [kicker, title, text, { kind: "list", key: "items", label: "النقاط" }, { kind: "image", key: "image", label: "الصورة" }],
  },
  {
    kind: "group", key: "operate", label: "05 — التشغيل",
    fields: [kicker, title, text],
  },
  {
    kind: "group", key: "grow", label: "06 — التسويق والنمو",
    fields: [
      kicker,
      { kind: "text", key: "titleLine1", label: "العنوان — السطر الأول" },
      { kind: "text", key: "titleLine2", label: "العنوان — السطر الثاني" },
      text,
      { kind: "list", key: "items", label: "النقاط" },
    ],
  },
  {
    kind: "group", key: "converge", label: "الشريط الفاصل",
    fields: [
      { kind: "text", key: "text", label: "النص" },
      { kind: "text", key: "accent", label: "النص الذهبي" },
    ],
  },
  {
    kind: "group", key: "howWeWork", label: "كيف نعمل معك",
    fields: [
      title,
      { kind: "text", key: "lead", label: "النص التعريفي" },
      { kind: "repeat", key: "steps", label: "المراحل", itemLabel: "مرحلة", fields: numTitleDesc, min: 1, max: 8 },
    ],
  },
  {
    kind: "group", key: "why", label: "لماذا البارون",
    fields: [
      { kind: "text", key: "titleLine1", label: "العنوان — السطر الأول" },
      { kind: "text", key: "titleAccent", label: "العنوان — السطر الذهبي" },
      { kind: "repeat", key: "reasons", label: "الأسباب", itemLabel: "سبب", fields: numTitleDesc, min: 1, max: 8 },
    ],
  },
  {
    kind: "group", key: "vision", label: "رؤيتنا",
    fields: [kicker, title, text],
  },
  {
    kind: "group", key: "cta", label: "قسم التواصل (أسفل الصفحة)",
    fields: [
      title,
      text,
      { kind: "text", key: "primaryCta", label: "زر واتساب" },
      { kind: "text", key: "secondaryCta", label: "الزر الثانوي" },
    ],
  },
];

const titleDesc: Field[] = [
  { kind: "text", key: "title", label: "العنوان" },
  { kind: "text", key: "desc", label: "الوصف", multiline: true },
];

export const solutionSchema: Schema = [
  {
    kind: "group", key: "_hero", label: "الواجهة",
    fields: [
      { kind: "text", key: "label", label: "التسمية", dir: "ltr", max: 40 },
      { kind: "text", key: "name", label: "اسم الحل" },
      {
        kind: "repeat", key: "heroTitle", label: "أسطر العنوان", itemLabel: "سطر", min: 1, max: 4,
        fields: [
          { kind: "text", key: "text", label: "النص" },
          { kind: "toggle", key: "accent", label: "بلون ذهبي" },
        ],
      },
      { kind: "text", key: "heroLead", label: "النص التعريفي", multiline: true },
      { kind: "text", key: "cta", label: "نص زر التواصل" },
    ],
  },
  {
    kind: "group", key: "_card", label: "البطاقة في الرئيسية وقائمة الهيدر",
    fields: [
      { kind: "text", key: "summary", label: "وصف البطاقة في الصفحة الرئيسية", multiline: true, max: 300 },
      { kind: "text", key: "menuText", label: "وصف القائمة في الهيدر", multiline: true, max: 300 },
    ],
  },
  {
    kind: "group", key: "_seo", label: "SEO",
    fields: [
      { kind: "text", key: "seoTitle", label: "عنوان الصفحة (Title)", max: 120, hint: "يفضّل أقل من 60 حرفًا" },
      { kind: "text", key: "seoDescription", label: "الوصف (Meta description)", multiline: true, max: 400, hint: "يفضّل بين 120 و160 حرفًا" },
    ],
  },
  {
    kind: "group", key: "_problem", label: "المشكلة",
    fields: [
      { kind: "text", key: "problemTitle", label: "العنوان" },
      { kind: "text", key: "problemText", label: "النص", multiline: true },
      { kind: "list", key: "problemPoints", label: "النقاط" },
    ],
  },
  {
    kind: "group", key: "_offering", label: "ماذا نقدم",
    fields: [
      {
        kind: "repeat", key: "offeringGroups", label: "المجموعات", itemLabel: "مجموعة", min: 1, max: 8,
        fields: [
          { kind: "text", key: "title", label: "العنوان" },
          { kind: "list", key: "items", label: "العناصر" },
        ],
      },
    ],
  },
  {
    kind: "group", key: "_outcomes", label: "النتائج",
    fields: [{ kind: "repeat", key: "outcomes", label: "النتائج", itemLabel: "نتيجة", fields: titleDesc, min: 1, max: 8 }],
  },
  {
    kind: "group", key: "_flow", label: "كيف يعمل",
    fields: [
      { kind: "text", key: "flowKicker", label: "العنوان الصغير" },
      { kind: "text", key: "flowTitle", label: "العنوان" },
      { kind: "text", key: "flowText", label: "النص", multiline: true },
    ],
  },
  {
    kind: "group", key: "_fit", label: "لمن يناسب",
    fields: [{ kind: "repeat", key: "fitCases", label: "الحالات", itemLabel: "حالة", fields: titleDesc, min: 1, max: 8 }],
  },
  {
    kind: "group", key: "_closing", label: "الخاتمة",
    fields: [
      { kind: "text", key: "closingText", label: "نص الخاتمة", multiline: true },
      { kind: "list", key: "quote", label: "الاقتباس (اختياري)", hint: "سطران: الأول بلون داكن والثاني ذهبي. اتركه فارغًا لإخفائه.", min: 0, max: 2 },
    ],
  },
];

/* Groups whose key starts with "_" are visual sections only: their fields
   live flat on the parent object (SolutionData is a flat shape). */
export function isFlatGroup(field: Field): boolean {
  return field.kind === "group" && field.key.startsWith("_");
}

/* ───────────── Sanitizer ───────────── */

export class ContentValidationError extends Error {}

type Plain = Record<string, unknown>;

function isPlain(v: unknown): v is Plain {
  return typeof v === "object" && v !== null && !Array.isArray(v);
}

function cleanText(v: unknown, max: number): string {
  if (typeof v !== "string") return "";
  // Strip control characters (keep newlines/tabs), normalise line endings.
  return v.replace(/\r\n?/g, "\n").replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, "").trim().slice(0, max);
}

function sanitizeFields(fields: Field[], input: Plain, fallback: Plain, out: Plain) {
  for (const f of fields) {
    if (f.kind === "group" && isFlatGroup(f)) {
      sanitizeFields(f.fields, input, fallback, out);
      continue;
    }
    out[f.key] = sanitizeField(f, input[f.key], fallback[f.key]);
  }
}

function sanitizeField(f: Field, value: unknown, fallback: unknown): unknown {
  switch (f.kind) {
    case "text":
      return cleanText(value, f.max ?? TEXT_MAX);
    case "toggle":
      return value === true;
    case "image": {
      const v = isPlain(value) ? value : {};
      const fb = isPlain(fallback) ? fallback : {};
      const src = isImageSrc(v.src) ? v.src : isImageSrc(fb.src) ? fb.src : "";
      return { src, alt: cleanText(v.alt, ALT_MAX) };
    }
    case "list": {
      const arr = Array.isArray(value) ? value : [];
      const items = arr.map((v) => cleanText(v, TEXT_MAX)).filter(Boolean);
      const max = f.max ?? LIST_MAX;
      if (items.length > max) throw new ContentValidationError(`«${f.label}»: الحد الأقصى ${max} عناصر.`);
      if (f.min !== undefined && items.length < f.min) throw new ContentValidationError(`«${f.label}»: الحد الأدنى ${f.min} عناصر.`);
      return items;
    }
    case "group": {
      const out: Plain = {};
      sanitizeFields(f.fields, isPlain(value) ? value : {}, isPlain(fallback) ? fallback : {}, out);
      return out;
    }
    case "repeat": {
      const arr = Array.isArray(value) ? value.filter(isPlain) : [];
      const fb = Array.isArray(fallback) ? fallback : [];
      if (f.fixed && arr.length !== fb.length) {
        throw new ContentValidationError(`«${f.label}»: عدد العناصر ثابت (${fb.length}).`);
      }
      const max = f.max ?? LIST_MAX;
      if (arr.length > max) throw new ContentValidationError(`«${f.label}»: الحد الأقصى ${max} عناصر.`);
      if (f.min !== undefined && arr.length < f.min) throw new ContentValidationError(`«${f.label}»: الحد الأدنى ${f.min}.`);
      return arr.map((item, i) => {
        const out: Plain = {};
        sanitizeFields(f.fields, item, isPlain(fb[i]) ? (fb[i] as Plain) : {}, out);
        return out;
      });
    }
  }
}

/** Returns a copy of `input` reduced to exactly the fields in `schema`. */
export function sanitize<T>(schema: Schema, input: unknown, fallback: T): T {
  if (!isPlain(input)) throw new ContentValidationError("بيانات غير صالحة.");
  const out: Plain = {};
  sanitizeFields(schema, input, fallback as Plain, out);
  return out as T;
}

/** Upload file names (under /media) referenced anywhere in a document. */
export function uploadsIn(data: unknown): string[] {
  const json = JSON.stringify(data ?? null);
  return [...new Set([...json.matchAll(/\/media\/([a-f0-9]{32}\.(?:jpg|png|webp|gif))/g)].map((m) => m[1]))];
}
