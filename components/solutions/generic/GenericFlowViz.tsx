import type { SolutionData } from "@/lib/content/types";

/* "How it works" visual for dashboard-added solutions:
   the problems → what we build → the outcomes, read right to left. */
export default function GenericFlowViz({ solution: s }: { solution: SolutionData }) {
  const columns = [
    { title: "قبل", items: s.problemPoints.slice(0, 5), tone: "problem" as const },
    { title: "الحل", items: s.offeringGroups.map((g) => g.title).slice(0, 5), tone: "solution" as const },
    { title: "النتيجة", items: s.outcomes.map((o) => o.title).slice(0, 5), tone: "result" as const },
  ];
  const chip = {
    problem: "border-red-100 bg-red-50 text-red-700",
    solution: "border-navy bg-navy text-white",
    result: "border-gold/30 bg-gold/10 text-gold-dark",
  };
  return (
    <div className="rounded-2xl border border-navy/5 bg-white p-6 shadow-xl shadow-navy/5 lg:p-8">
      <div className="grid items-start gap-6 md:grid-cols-[1fr_auto_1fr_auto_1fr]">
        {columns.map((col, i) => (
          <div key={col.title} className="contents">
            <div className="flex flex-col gap-2.5">
              <span className="mb-1 text-xs font-bold tracking-wide text-navy/40">{col.title}</span>
              {col.items.map((item, j) => (
                <span key={j} className={`rounded-lg border px-3.5 py-2.5 text-sm font-semibold ${chip[col.tone]}`}>
                  {item}
                </span>
              ))}
            </div>
            {i < columns.length - 1 && (
              <span aria-hidden="true" className="hidden self-center text-2xl text-gold md:block">
                ←
              </span>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
