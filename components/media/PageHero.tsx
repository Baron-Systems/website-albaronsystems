import { E } from "@/components/edit/EditContext";

/* Navy intro band for the news / articles / gallery pages.
   data-hero-dark lets the Header switch to its light-on-dark style.
   With `editPath`, the texts are editable in /admin/edit. */
export default function PageHero({
  kicker,
  title,
  lead,
  editPath,
  children,
}: {
  kicker?: string;
  title: string;
  lead?: string;
  editPath?: string;
  children?: React.ReactNode;
}) {
  const t = (field: string, value: string, multiline?: boolean) =>
    editPath ? <E path={`${editPath}.${field}`} multiline={multiline}>{value}</E> : value;
  return (
    <section data-hero-dark="" className="relative overflow-hidden bg-navy">
      <div className="absolute inset-0 opacity-[0.04] pointer-events-none">
        <div
          className="h-full w-full"
          style={{
            backgroundImage: "radial-gradient(circle at 1px 1px, #f7f6f3 1px, transparent 0)",
            backgroundSize: "48px 48px",
          }}
        />
      </div>
      <div className="absolute -bottom-40 left-1/2 h-[320px] w-[640px] -translate-x-1/2 rounded-full bg-gold/10 blur-[120px] pointer-events-none" />
      <div className="relative z-10 mx-auto max-w-[1400px] px-6 pb-16 pt-36 lg:px-10 lg:pb-20 lg:pt-44">
        {kicker && (
          <span className="mb-5 inline-block text-xs font-bold tracking-[0.2em] text-gold">{t("kicker", kicker)}</span>
        )}
        <h1 className="max-w-4xl text-4xl font-extrabold leading-[1.2] text-white md:text-5xl lg:text-6xl">
          {t("title", title)}
        </h1>
        {lead !== undefined && (editPath || lead) && (
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-white/60 md:text-xl">{t("lead", lead, true)}</p>
        )}
        {children}
      </div>
    </section>
  );
}
