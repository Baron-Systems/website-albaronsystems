import { EditProvider, EditScope } from "./EditContext";
import { getDocValue, getSolutionList } from "@/lib/content";
import { getDocDef } from "@/lib/content/registry";

/* Server wrapper for /admin/edit pages: loads the documents being edited
   and the list of editable pages for the toolbar's page switcher. */
export default function EditShell({
  scope,
  extraDocs = [],
  currentHref,
  viewHref,
  children,
}: {
  /** Document most text on the page belongs to. */
  scope: string;
  /** Other documents shown on the page (e.g. solution cards on the homepage). */
  extraDocs?: string[];
  currentHref: string;
  viewHref: string;
  children: React.ReactNode;
}) {
  const docs: Record<string, unknown> = {};
  for (const id of [scope, ...extraDocs]) {
    const def = getDocDef(id);
    if (def) docs[id] = getDocValue(id, def.defaults);
  }
  // Solutions carry a display number that is derived, not stored.
  for (const s of getSolutionList()) {
    const id = `solution:${s.slug}`;
    if (docs[id]) docs[id] = { ...(docs[id] as object), num: s.num };
  }

  const pages = [
    { href: "/admin/edit", label: "الصفحة الرئيسية" },
    ...getSolutionList().map((s) => ({
      href: `/admin/edit/solutions/${encodeURIComponent(s.slug)}`,
      label: `حل: ${s.name}`,
    })),
    { href: "/admin/edit/news", label: "صفحة الأخبار" },
    { href: "/admin/edit/articles", label: "صفحة المقالات" },
    { href: "/admin/edit/gallery", label: "صفحة المعرض" },
  ];

  return (
    <EditProvider docs={docs} pages={pages} currentHref={currentHref} viewHref={viewHref}>
      <EditScope doc={scope}>{children}</EditScope>
    </EditProvider>
  );
}
