import React from "react";

const inputs = ["إجراءات خاصة", "موافقات", "استثناءات"];
const outputs = ["سير عمل واضح", "واجهة مخصصة", "صلاحيات دقيقة"];

export default function HeroBlueprint() {
  return (
    <div className="relative">
      {/* Glow behind */}
      <div className="absolute -inset-6 bg-gold/15 blur-[60px] rounded-full pointer-events-none" />

      {/* Panel */}
      <div className="relative rounded-2xl border border-white/10 bg-white/[0.05] backdrop-blur-md p-6 lg:p-7 shadow-2xl shadow-navy-dark/40">
        <div className="flex items-center justify-between mb-6">
          <span className="text-white/30 text-[11px] font-medium tracking-[0.15em]">
            BLUEPRINT
          </span>
          <span className="text-white/40 text-[10px] font-medium">
            تصميم حسب عملك
          </span>
        </div>

        <div className="flex items-center gap-4">
          {/* Messy inputs */}
          <div className="flex-1 flex flex-col gap-2.5">
            {inputs.map((item, i) => (
              <span
                key={item}
                className="inline-flex items-center justify-center rounded-lg border border-dashed border-white/20 px-3 py-2 text-[11px] font-medium text-white/45"
                style={{ transform: `rotate(${[-3, 2, -2][i]}deg)` }}
              >
                {item}
              </span>
            ))}
            <span className="text-center text-white/25 text-[10px] mt-1">
              طريقة عملك كما هي
            </span>
          </div>

          {/* Arrow */}
          <div className="flex flex-col items-center gap-1 shrink-0">
            <svg
              width="26"
              height="26"
              viewBox="0 0 24 24"
              fill="none"
              stroke="#b38942"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M19 12H5" />
              <path d="M11 6l-6 6 6 6" />
            </svg>
            <span className="text-gold/70 text-[9px] font-bold">نحوّلها</span>
          </div>

          {/* Ordered outputs */}
          <div className="flex-1 flex flex-col gap-2.5">
            {outputs.map((item, i) => (
              <span
                key={item}
                className="inline-flex items-center gap-2 rounded-lg bg-white/8 border border-white/10 px-3 py-2 text-[11px] font-semibold text-white"
              >
                <span className="flex items-center justify-center w-4 h-4 rounded-full bg-gold text-white text-[9px] font-bold shrink-0">
                  {i + 1}
                </span>
                {item}
              </span>
            ))}
            <span className="text-center text-gold/70 text-[10px] mt-1 font-medium">
              نظام مبني حولك
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
