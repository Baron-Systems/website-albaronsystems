import PageHero from "./PageHero";
import EntryCard from "./EntryCard";
import { collections } from "@/lib/entries/config";
import { listEntries } from "@/lib/entries/store";
import { E } from "@/components/edit/EditContext";

/* Shared list page for news and articles. */
export default function EntryListing({
  type,
  copy,
}: {
  type: "news" | "article";
  copy: { kicker: string; title: string; lead: string; empty: string; readMore: string };
}) {
  const entries = listEntries(type, { publishedOnly: true });
  const base = collections[type].publicBase;
  const key = type === "news" ? "news" : "articles";

  return (
    <>
      <PageHero kicker={copy.kicker} title={copy.title} lead={copy.lead} editPath={key} />
      <section className="mx-auto max-w-[1400px] px-6 py-16 lg:px-10 lg:py-24">
        {entries.length === 0 ? (
          <p className="py-16 text-center text-lg text-navy/45"><E path={`${key}.empty`}>{copy.empty}</E></p>
        ) : (
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {entries.map((e) => (
              <EntryCard key={e.id} entry={e} href={`${base}/${encodeURIComponent(e.slug)}`} readMore={<E path={`${key}.readMore`}>{copy.readMore}</E>} />
            ))}
          </div>
        )}
      </section>
    </>
  );
}
