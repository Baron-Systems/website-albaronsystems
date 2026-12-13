import Link from "next/link";
import RichText from "./RichText";
import PageHero from "./PageHero";
import { collections, formatDate, mediaUrl, type Entry } from "@/lib/entries/config";

/* Shared detail page for one news item or article. */
export default function EntryDetail({ entry, backLabel }: { entry: Entry; backLabel: string }) {
  const col = collections[entry.type as "news" | "article"];
  return (
    <article>
      <PageHero title={entry.title} lead={entry.excerpt || undefined}>
        <div className="mt-8 flex flex-wrap items-center gap-3 text-sm">
          <time dateTime={entry.date} className="font-semibold text-gold">
            {formatDate(entry.date)}
          </time>
          {entry.category && (
            <>
              <span className="h-1 w-1 rounded-full bg-white/30" />
              <span className="rounded-full border border-white/15 px-3 py-1 text-xs font-semibold text-white/70">
                {entry.category}
              </span>
            </>
          )}
        </div>
      </PageHero>

      <div className="mx-auto max-w-3xl px-6 py-14 lg:py-20">
        {entry.image && (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={mediaUrl(entry.image)}
            alt={entry.title}
            className="-mt-28 mb-12 w-full rounded-2xl border border-navy/5 shadow-2xl shadow-navy/15 lg:-mt-36"
          />
        )}
        {entry.body ? <RichText text={entry.body} /> : null}

        <div className="mt-16 border-t border-navy/10 pt-8">
          <Link href={col.publicBase} className="inline-flex items-center gap-2 font-semibold text-navy/60 transition hover:text-gold">
            <span aria-hidden="true">→</span> {backLabel}
          </Link>
        </div>
      </div>
    </article>
  );
}
