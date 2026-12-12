"use client";

import React, { useEffect, useRef, useState } from "react";

const chips = [
  { label: "طلب عبر واتساب", scatter: { x: 16, y: 14, r: -6 } },
  { label: "اعتماد شفهي", scatter: { x: 62, y: 9, r: 5 } },
  { label: "تسجيل في إكسل", scatter: { x: 28, y: 44, r: -4 } },
  { label: "تمرير ورقي", scatter: { x: 72, y: 48, r: 7 } },
  { label: "متابعة هاتفية", scatter: { x: 20, y: 72, r: -8 } },
];

const phaseDurations = [2600, 2800, 3200];
const phaseCaptions = [
  "سير العمل اليوم: خطوات مبعثرة بين أدوات وأشخاص وقنوات.",
  "نعيد تصميمها كمسار واحد واضح — بترتيب وصلاحيات.",
  "ثم تتحول إلى واجهة نظام متكاملة يعمل عليها فريقك.",
];
const phaseNames = ["قبل", "أثناء", "بعد"];

export default function WorkflowMorphViz() {
  const [phase, setPhase] = useState(0);
  const [running, setRunning] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = rootRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => setRunning(entry.isIntersecting),
      { threshold: 0.3 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!running) return;
    const timer = setTimeout(
      () => setPhase((p) => (p + 1) % 3),
      phaseDurations[phase]
    );
    return () => clearTimeout(timer);
  }, [phase, running]);

  const aligned = phase >= 1;
  const framed = phase >= 2;

  return (
    <div
      ref={rootRef}
      className="relative mx-auto max-w-[1100px] rounded-3xl border border-navy/8 bg-white p-6 md:p-10 shadow-xl shadow-navy/5 overflow-hidden"
    >
      {/* Panel header */}
      <div className="flex items-center justify-between mb-8">
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded-full bg-red-400" />
          <div className="w-3 h-3 rounded-full bg-yellow-400" />
          <div className="w-3 h-3 rounded-full bg-green-400" />
        </div>
        <span className="text-navy/30 text-xs font-medium tracking-wide">
          CUSTOM SOLUTION
        </span>
        <span className="text-[11px] font-bold text-navy/40">
          {phaseNames[phase]}
        </span>
      </div>

      {/* Morph canvas */}
      <div className="relative h-[380px] md:h-[420px]">
        {/* Interface frame — appears in phase 2 */}
        <div
          className={`absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[min(340px,88%)] h-[92%] rounded-2xl border border-navy/12 bg-ivory/70 transition-all duration-700 ${
            framed ? "opacity-100 scale-100" : "opacity-0 scale-95"
          }`}
        >
          <div className="flex items-center gap-1.5 px-4 py-2.5 border-b border-navy/8">
            <span className="w-2 h-2 rounded-full bg-navy/15" />
            <span className="w-2 h-2 rounded-full bg-navy/15" />
            <span className="w-2 h-2 rounded-full bg-navy/15" />
            <span className="ms-auto text-[10px] font-bold text-navy/40 tracking-wider">
              نظامك المخصص
            </span>
          </div>
        </div>

        {/* Flow connector line — appears in phase 1+ */}
        <div
          className={`absolute left-1/2 top-[16%] bottom-[8%] w-px bg-gold/50 -translate-x-1/2 transition-all duration-700 delay-300 origin-top ${
            aligned ? "scale-y-100 opacity-100" : "scale-y-0 opacity-0"
          }`}
        />

        {/* Chips */}
        {chips.map((chip, i) => {
          const flowY = 18 + i * 17;
          const x = aligned ? 50 : chip.scatter.x;
          const y = aligned ? flowY : chip.scatter.y;
          const rot = aligned ? 0 : chip.scatter.r;
          return (
            <div
              key={chip.label}
              className={`absolute z-10 flex items-center gap-2 rounded-lg px-4 py-2.5 text-[13px] md:text-sm font-semibold whitespace-nowrap transition-all duration-[900ms] ease-in-out ${
                framed
                  ? "bg-white border border-navy/10 text-navy shadow-sm"
                  : aligned
                    ? "bg-white border-2 border-navy text-navy shadow-md"
                    : "bg-ivory border border-dashed border-navy/25 text-navy/55"
              }`}
              style={{
                left: `${x}%`,
                top: `${y}%`,
                transform: `translate(-50%, -50%) rotate(${rot}deg) scale(${framed ? 0.92 : 1})`,
              }}
            >
              {/* Step number badge */}
              <span
                className={`flex items-center justify-center w-5 h-5 rounded-full bg-gold text-white text-[10px] font-bold shrink-0 transition-all duration-500 ${
                  aligned ? "opacity-100 scale-100" : "opacity-0 scale-0 w-0"
                }`}
              >
                {i + 1}
              </span>
              {chip.label}
            </div>
          );
        })}
      </div>

      {/* Status line */}
      <div className="mt-8 pt-6 border-t border-navy/8 flex flex-col sm:flex-row items-center justify-between gap-4">
        <p key={phase} className="text-navy/60 text-sm animate-fade-in">
          {phaseCaptions[phase]}
        </p>
        <div className="flex items-center gap-2 shrink-0">
          {phaseCaptions.map((_, i) => (
            <span
              key={i}
              className={`h-1.5 rounded-full transition-all duration-500 ${
                phase === i ? "w-7 bg-gold" : "w-4 bg-navy/15"
              }`}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
