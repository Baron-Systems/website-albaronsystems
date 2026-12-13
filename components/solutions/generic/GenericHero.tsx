import type { SolutionData } from "@/lib/content/types";

/* Hero panel for solutions added from the dashboard: their offering groups
   as connected modules, in the same glass style as the custom visuals. */
export default function GenericHero({ solution: s }: { solution: SolutionData }) {
  const groups = s.offeringGroups.slice(0, 5);
  return (
    <div className="relative">
      <div className="absolute -inset-6 rounded-full bg-gold/15 blur-[60px] pointer-events-none" />
      <div className="relative rounded-2xl border border-white/10 bg-white/[0.05] p-6 shadow-2xl shadow-navy-dark/40 backdrop-blur-md lg:p-7">
        <div className="mb-6 flex items-center justify-between">
          <span className="text-[11px] font-medium tracking-[0.15em] text-white/30" dir="ltr">
            {s.label}
          </span>
          <span className="flex items-center gap-1.5 text-[10px] font-bold text-gold">
            <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-gold" />
            منظومة مترابطة
          </span>
        </div>
        <div className="relative flex flex-col gap-3">
          <span aria-hidden="true" className="absolute bottom-5 right-[19px] top-5 w-px bg-gradient-to-b from-gold/60 via-gold/30 to-transparent" />
          {groups.map((g, i) => (
            <div key={i} className="relative flex items-center gap-4">
              <span className="relative z-10 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-gold/30 bg-navy text-xs font-bold text-gold" dir="ltr">
                {String(i + 1).padStart(2, "0")}
              </span>
              <div className="flex-1 rounded-xl border border-white/10 bg-white/[0.04] px-4 py-3">
                <span className="block text-sm font-bold text-white">{g.title}</span>
                {g.items.length > 0 && (
                  <span className="mt-0.5 block truncate text-xs text-white/40">{g.items.join(" · ")}</span>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
