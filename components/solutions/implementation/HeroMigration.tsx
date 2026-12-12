import React from "react";

const rows = [
  { label: "تجهيز البيانات", done: true },
  { label: "الأصناف والأرصدة", done: true },
  { label: "المخزون الافتتاحي", done: false, active: true },
  { label: "تدريب الفريق", done: false },
];

export default function HeroMigration() {
  return (
    <div className="relative">
      {/* Glow behind */}
      <div className="absolute -inset-6 bg-gold/15 blur-[60px] rounded-full pointer-events-none" />

      {/* Panel */}
      <div className="relative rounded-2xl border border-white/10 bg-white/[0.05] backdrop-blur-md p-6 lg:p-7 shadow-2xl shadow-navy-dark/40">
        <div className="flex items-center justify-between mb-6">
          <span className="text-white/30 text-[11px] font-medium tracking-[0.15em]">
            GO-LIVE PLAN
          </span>
          <span className="text-gold text-[11px] font-bold">٦٢٪</span>
        </div>

        {/* Checklist */}
        <div className="flex flex-col gap-2.5 mb-6">
          {rows.map((row) => (
            <div
              key={row.label}
              className={`flex items-center gap-3 rounded-lg px-3.5 py-3 border transition-colors ${
                row.done
                  ? "border-white/8 bg-white/6"
                  : row.active
                    ? "border-gold/40 bg-gold/10"
                    : "border-white/8 bg-white/[0.02]"
              }`}
            >
              <span
                className={`flex items-center justify-center w-5 h-5 rounded-full shrink-0 ${
                  row.done
                    ? "bg-gold text-white"
                    : row.active
                      ? "border-2 border-gold"
                      : "border-2 border-white/15"
                }`}
              >
                {row.done && (
                  <svg width="10" height="10" viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M10 2.5 4.8 9 2 6.4" />
                  </svg>
                )}
                {row.active && (
                  <span className="w-1.5 h-1.5 rounded-full bg-gold animate-pulse" />
                )}
              </span>
              <span
                className={`text-[12px] font-semibold ${
                  row.done
                    ? "text-white/80"
                    : row.active
                      ? "text-white"
                      : "text-white/40"
                }`}
              >
                {row.label}
              </span>
              {row.active && (
                <span className="ms-auto text-gold text-[9px] font-bold">
                  جاري الآن
                </span>
              )}
            </div>
          ))}
        </div>

        {/* Progress bar */}
        <div className="h-1.5 rounded-full bg-white/10 overflow-hidden">
          <div className="h-full w-[62%] rounded-full bg-gold" />
        </div>
        <div className="flex items-center justify-between mt-2.5">
          <span className="text-white/35 text-[10px]">التجهيز والتشغيل</span>
          <span className="text-white/35 text-[10px]">إلى الإطلاق</span>
        </div>
      </div>
    </div>
  );
}
