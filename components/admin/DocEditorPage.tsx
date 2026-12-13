import { notFound } from "next/navigation";
import Link from "next/link";
import ContentEditor from "./ContentEditor";
import { getDocValue } from "@/lib/content";
import { getDocDef } from "@/lib/content/registry";
import { readDoc } from "@/lib/content/store";

/* Server wrapper: loads one document and hands it to the client editor. */
export default function DocEditorPage({
  docId,
  description,
  back,
}: {
  docId: string;
  description?: string;
  back?: { href: string; label: string };
}) {
  const def = getDocDef(docId);
  if (!def) notFound();

  return (
    <>
      {back && (
        <Link href={back.href} className="mb-3 inline-block text-sm font-semibold text-navy/50 hover:text-gold-dark">
          → {back.label}
        </Link>
      )}
      <h1 className="text-2xl font-extrabold text-navy sm:text-3xl">{def.label}</h1>
      {description && <p className="mt-1 mb-2 text-sm text-navy/55">{description}</p>}
      <div className="mt-4">
        <ContentEditor
          key={docId}
          docId={def.id}
          schema={def.schema}
          initial={getDocValue(def.id, def.defaults)}
          viewHref={def.viewHref}
          updatedAt={readDoc(def.id)?.updatedAt}
        />
      </div>
    </>
  );
}
