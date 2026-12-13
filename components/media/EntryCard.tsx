import Link from "next/link";
import { formatDate, mediaUrl, type Entry } from "@/lib/entries/config";

export default function EntryCard({ entry, href, readMore }: { entry: Entry; href: string; readMore: React.ReactNode }) {
  return (
    <Link
      href={href}
      className="group flex flex-col overflow-hidden rounded-2xl border border-navy/8 bg-white shadow-sm shadow-navy/5 transition duration-300 hover:-translate-y-1 hover:border-gold/40 hover:shadow-xl hover:shadow-navy/10"
    >
      <div className="relative aspect-[16/10] overflow-hidden bg-navy/5">
        {entry.image ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={mediaUrl(entry.image)}
            alt=""
            loading="lazy"
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center bg-navy">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/logo-mark.png" alt="" className="h-16 w-auto opacity-20 brightness-0 invert" />
          </div>
        )}
        {entry.category && (
          <span className="absolute right-3 top-3 rounded-full bg-white/90 px-3 py-1 text-[11px] font-bold text-navy shadow-sm backdrop-blur-sm">
            {entry.category}
          </span>
        )}
      </div>
      <div className="flex flex-1 flex-col gap-3 p-6">
        <time dateTime={entry.date} className="text-xs font-semibold text-gold">
          {formatDate(entry.date)}
        </time>
        <h2 className="text-xl font-bold leading-snug text-navy transition-colors group-hover:text-navy-light">
          {entry.title}
        </h2>
        {entry.excerpt && <p className="line-clamp-3 text-sm leading-relaxed text-navy/55">{entry.excerpt}</p>}
        <span className="mt-auto flex items-center gap-2 pt-2 text-sm font-semibold text-navy/45 transition-colors group-hover:text-gold">
          {readMore}
          <span aria-hidden="true" className="transition-transform duration-300 group-hover:-translate-x-1">←</span>
        </span>
      </div>
    </Link>
  );
}
