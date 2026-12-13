import Link from "next/link";
import { notFound } from "next/navigation";
import EntryForm from "./EntryForm";
import { collections } from "@/lib/entries/config";
import { getEntryById } from "@/lib/entries/store";

export default function EntryEditPage({
  type,
  id,
  justCreated,
}: {
  type: "news" | "article";
  id: string | null;
  justCreated?: boolean;
}) {
  const col = collections[type];
  let entry = null;
  if (id !== null) {
    entry = /^\d+$/.test(id) ? getEntryById(Number(id)) : null;
    if (!entry || entry.type !== type) notFound();
  }
  return (
    <>
      <Link href={col.adminBase} className="mb-3 inline-block text-sm font-semibold text-navy/50 hover:text-gold-dark">
        → {col.label}
      </Link>
      <h1 className="mb-4 text-2xl font-extrabold text-navy sm:text-3xl">
        {entry ? `تعديل ${col.singular}` : `${col.singular} جديد`}
      </h1>
      <EntryForm key={entry?.id ?? "new"} collection={col} entry={entry} justCreated={justCreated} />
    </>
  );
}
