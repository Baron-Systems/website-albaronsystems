"use client";

import React, { useEffect, useRef, useState } from "react";

const stages = [
  { label: "المحتوى", metric: "وصول ٤٨٬٠٠٠", w: 100 },
  { label: "الحملة", metric: "تفاعل ٦٬٢٠٠", w: 82 },
  { label: "عميل محتمل", metric: "٩٤٠ مهتمًا", w: 66 },
  { label: "عميل", metric: "١٢٨ عميلًا", w: 50 },
  { label: "بيع", metric: "٧٤ عملية", w: 38 },
  { label: "النتيجة", metric: "عائد ٤٫٥×", w: 28, result: true },
];

const stepDurations = [1500, 1300, 1300, 1300, 1500, 3200];
const stepCaptions = [
  "المحتوى يصنع الظهور الأول.",
  "الحملة توصله إلى الجمهور الصحيح.",
  "الاهتمام يتحول إلى عميل محتمل.",
  "المحتمل يصبح عميلًا فعليًا.",
  "العميل يشتري — بيع حقيقي داخل النظام.",
  "النتيجة قابلة للقياس — ونعرف ما الذي أدى إليها.",
];

export default function FunnelViz() {
  const [step, setStep] = useState(0);
  const [running, setRunning] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const done = step === stages.length - 1;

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
      () => setStep((s) => (s + 1) % stages.length),
      stepDurations[step]
    );
    return () => clearTimeout(timer);
  }, [step, running]);

  return (
    <div
      ref={rootRef}
      className="relative mx-auto max-w-[1100px] rounded-3xl border border-navy/8 bg-white p-6 md:p-10 shadow-xl shadow-navy/5 overflow-hidden"
    >
      {/* Panel header */}
      <div className="flex items-center justify-between mb-10">
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded-full bg-red-400" />
          <div className="w-3 h-3 rounded-full bg-yellow-400" />
          <div className="w-3 h-3 rounded-full bg-green-400" />
        </div>
        <span className="text-navy/30 text-xs font-medium tracking-wide">
          GROWTH FUNNEL
        </span>
        <span className="text-[11px] font-bold text-navy/40">
          من الظهور إلى النتيجة
        </span>
      </div>

      {/* Funnel */}
      <div className="mx-auto max-w-[640px]">
        {stages.map((stage, i) => {
          const isActive = step === i;
          const isPassed = step > i;
          const reached = isActive || isPassed;
          return (
            <React.Fragment key={stage.label}>
              <div
                className={`relative mx-auto rounded-xl border h-14 md:h-16 flex items-center justify-center gap-3 px-4 min-w-[150px] transition-all duration-500 ${
                  stage.result && reached
                    ? "bg-gold border-gold text-white shadow-lg shadow-gold/25"
                    : isActive
                      ? "bg-navy border-navy text-white shadow-lg shadow-navy/20 scale-[1.02]"
                      : isPassed
                        ? "bg-navy/[0.07] border-navy/15 text-navy"
                        : "bg-white border-dashed border-navy/15 text-navy/40"
                }`}
                style={{ width: `${stage.w}%` }}
              >
                <span className="text-sm md:text-base font-bold whitespace-nowrap">
                  {stage.label}
                </span>
                <span
                  className={`text-[10px] md:text-[11px] font-bold rounded-md px-2 py-0.5 whitespace-nowrap transition-all duration-500 ${
                    reached
                      ? stage.result
                        ? "bg-white/20 text-white opacity-100"
                        : isActive
                          ? "bg-gold/25 text-gold-light opacity-100"
                          : "bg-gold/15 text-gold-dark opacity-100"
                      : "opacity-0"
                  }`}
                >
                  {stage.metric}
                </span>
              </div>
              {i < stages.length - 1 && (
                <div className="flex justify-center py-1">
                  <svg
                    width="14"
                    height="14"
                    viewBox="0 0 24 24"
                    fill="none"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className={`transition-colors duration-500 ${
                      step > i ? "stroke-gold" : "stroke-navy/20"
                    }`}
                  >
                    <path d="M12 5v14" />
                    <path d="m19 12-7 7-7-7" />
                  </svg>
                </div>
              )}
            </React.Fragment>
          );
        })}
      </div>

      {/* Status line */}
      <div className="mt-10 pt-6 border-t border-navy/8 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-3 min-h-6">
          {done ? (
            <>
              <span className="flex items-center justify-center w-6 h-6 rounded-full bg-gold text-white shrink-0">
                <svg width="12" height="12" viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M10 2.5 4.8 9 2 6.4" />
                </svg>
              </span>
              <p className="text-gold-dark font-bold text-sm animate-fade-in">
                {stepCaptions[step]}
              </p>
            </>
          ) : (
            <>
              <span className="w-2.5 h-2.5 rounded-full bg-gold animate-pulse shrink-0" />
              <p key={step} className="text-navy/60 text-sm animate-fade-in">
                {stepCaptions[step]}
              </p>
            </>
          )}
        </div>
        <div className="flex items-center gap-2 shrink-0">
          {stages.map((_, i) => (
            <span
              key={i}
              className={`h-1.5 rounded-full transition-all duration-500 ${
                step === i ? "w-7 bg-gold" : step > i ? "w-4 bg-navy/40" : "w-4 bg-navy/15"
              }`}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
