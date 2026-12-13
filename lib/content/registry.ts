import { defaultHome } from "./defaults/home";
import { defaultContact, defaultMediaPages, defaultSeo } from "./defaults/site";
import {
  contactSchema,
  homeSchema,
  mediaPagesSchema,
  seoSchema,
  solutionSchema,
  type Schema,
} from "./schema";
import { getSolution, getSolutionSlugs, solutionDefaults } from "./index";

/* Every document the dashboard can edit, keyed by its storage key. */

export interface DocDef {
  id: string;
  label: string;
  schema: Schema;
  defaults: unknown;
  /** Public page to preview after saving. */
  viewHref: string;
  /** Dashboard page that edits it. */
  editHref: string;
}

const fixedDocs: Record<string, DocDef> = {
  home: { id: "home", label: "الصفحة الرئيسية", schema: homeSchema, defaults: defaultHome, viewHref: "/", editHref: "/admin/home" },
  contact: { id: "contact", label: "بيانات التواصل", schema: contactSchema, defaults: defaultContact, viewHref: "/#contact", editHref: "/admin/contact" },
  mediaPages: { id: "mediaPages", label: "مقدمات الأخبار والمقالات والمعرض", schema: mediaPagesSchema, defaults: defaultMediaPages, viewHref: "/news", editHref: "/admin/pages" },
  seo: { id: "seo", label: "تحسين محركات البحث (SEO)", schema: seoSchema, defaults: defaultSeo, viewHref: "/", editHref: "/admin/seo" },
};

export function getDocDef(id: string): DocDef | null {
  if (id in fixedDocs) return fixedDocs[id];
  if (id.startsWith("solution:")) {
    const slug = id.slice("solution:".length);
    const solution = getSolution(slug);
    if (!solution) return null;
    return {
      id,
      label: solution.name || slug,
      schema: solutionSchema,
      defaults: solutionDefaults(slug, solution.name),
      viewHref: `/solutions/${slug}`,
      editHref: `/admin/solutions/${slug}`,
    };
  }
  return null;
}

export function allDocDefs(): DocDef[] {
  return [
    fixedDocs.home,
    ...getSolutionSlugs().flatMap((s) => getDocDef(`solution:${s}`) ?? []),
    fixedDocs.mediaPages,
    fixedDocs.contact,
    fixedDocs.seo,
  ];
}
