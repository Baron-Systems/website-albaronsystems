import Link from "next/link";
import { formatDate, mediaUrl, type CollectionDef } from "@/lib/entries/config";
import { listEntries } from "@/lib/entries/store";

export default function EntryList({ collection }: { collection: CollectionDef }) {
  const entries = listEntries(collection.type);

  return (
    <>
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold text-navy sm:text-3xl">{collection.label}</h1>
          <p className="mt-1 text-sm text-navy/55">
            {entries.length} {collection.singular} · {entries.filter((e) => e.published).length} منشور
          </p>
        </div>
        <Link
          href={`${collection.adminBase}/new`}
          className="inline-flex h-10 items-center justify-center rounded-full bg-gold px-6 text-sm font-bold text-white transition hover:bg-gold-dark"
        >
          + إضافة {collection.singular}
        </Link>
      </div>

      {entries.length === 0 ? (
        <div className="mt-8 rounded-2xl border border-dashed border-navy/15 bg-white px-6 py-16 text-center text-navy/50">
          لا يوجد أي {collection.singular} بعد.
        </div>
      ) : (
        <ul className="mt-8 divide-y divide-navy/5 overflow-hidden rounded-2xl border border-navy/10 bg-white">
          {entries.map((e) => (
            <li key={e.id}>
              <Link href={`${collection.adminBase}/${e.id}`} className="flex items-center gap-4 px-4 py-3 transition hover:bg-ivory">
                <span className="h-12 w-16 shrink-0 overflow-hidden rounded-md bg-navy/5">
                  {e.image && (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img src={mediaUrl(e.image)} alt="" className="h-full w-full object-cover" />
                  )}
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block truncate font-bold text-navy">{e.title}</span>
                  <span className="mt-0.5 block text-xs text-navy/45">
                    {formatDate(e.date)}
                    {e.category && ` · ${e.category}`}
                  </span>
                </span>
                <span
                  className={`shrink-0 rounded-full px-2.5 py-1 text-[11px] font-bold ${
                    e.published ? "bg-emerald-50 text-emerald-700" : "bg-navy/5 text-navy/50"
                  }`}
                >
                  {e.published ? "منشور" : "مسودة"}
                </span>
              </Link>
            </li>
          ))}
        </ul>
      )}
    </>
  );
}
