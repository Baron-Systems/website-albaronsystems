import React from "react";

const stages = [
  { label: "وصول", w: 100 },
  { label: "اهتمام", w: 78 },
  { label: "عملاء محتملون", w: 56 },
  { label: "مبيعات", w: 36 },
];

export default function HeroFunnel() {
  return (
    <div className="relative">
      {/* Glow behind */}
      <div className="absolute -inset-6 bg-gold/15 blur-[60px] rounded-full pointer-events-none" />

      {/* Panel */}
      <div className="relative rounded-2xl border border-white/10 bg-white/[0.05] backdrop-blur-md p-6 lg:p-7 shadow-2xl shadow-navy-dark/40">
        <div className="flex items-center justify-between mb-6">
          <span className="text-white/30 text-[11px] font-medium tracking-[0.15em]">
            GROWTH PIPELINE
          </span>
          <span className="flex items-center gap-1.5 text-[10px] font-bold text-gold">
            <span className="w-1.5 h-1.5 rounded-full bg-gold animate-pulse" />
            قابل للقياس
          </span>
        </div>

        {/* Mini funnel */}
        <div className="flex flex-col gap-2.5 mb-6">
          {stages.map((stage, i) => (
            <div
              key={stage.label}
              className="mx-auto h-9 rounded-lg flex items-center justify-center border transition-colors"
              style={{
                width: `${stage.w}%`,
                backgroundColor:
                  i === stages.length - 1
                    ? "rgba(179,137,66,0.25)"
                    : "rgba(255,255,255,0.06)",
                borderColor:
                  i === stages.length - 1
                    ? "rgba(179,137,66,0.5)"
                    : "rgba(255,255,255,0.1)",
              }}
            >
              <span
                className={`text-[11px] font-bold ${
                  i === stages.length - 1 ? "text-gold-light" : "text-white/60"
                }`}
              >
                {stage.label}
              </span>
            </div>
          ))}
        </div>

        {/* Result strip */}
        <div className="flex items-center justify-between rounded-xl bg-gold/15 border border-gold/30 px-4 py-3">
          <span className="text-white/70 text-xs font-bold">
            العائد على الحملة
          </span>
          <span className="text-gold font-extrabold text-lg">٤٫٥×</span>
        </div>
      </div>
    </div>
  );
}
