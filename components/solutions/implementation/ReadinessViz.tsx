"use client";

import React, { useEffect, useRef, useState } from "react";

const items = [
  { chaos: "أصناف في إكسل", row: "الأصناف", caption: "نُدخل الأصناف إلى النظام." },
  { chaos: "أرصدة ورقية", row: "الأرصدة", caption: "نضبط الأرصدة الافتتاحية." },
  { chaos: "عملاء متفرقون", row: "العملاء والموردون", caption: "ننظّم بيانات العملاء والموردين." },
  { chaos: "مخزون غير مجرّد", row: "المخزون الافتتاحي", caption: "نجهّز المخزون الافتتاحي بعد الجرد." },
  { chaos: "أسعار قديمة", row: "الأسعار", caption: "نحدّث الأسعار والإعدادات." },
  { chaos: "صلاحيات مبهمة", row: "المستخدمون والصلاحيات", caption: "نضبط المستخدمين وصلاحياتهم." },
];

const stepDurations = [1150, 1150, 1150, 1150, 1150, 1150, 3200];

export default function ReadinessViz() {
  const [step, setStep] = useState(0);
  const [running, setRunning] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const ready = step >= items.length;
  const progress = Math.round((Math.min(step, items.length) / items.length) * 100);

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
      () => setStep((s) => (s + 1) % (items.length + 1)),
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
          IMPLEMENTATION
        </span>
        <span className="text-[11px] font-bold text-gold">{progress}٪</span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-[1fr_auto_1.2fr] items-center gap-8 lg:gap-10">
        {/* Chaos zone */}
        <div>
          <p className="text-navy/40 text-xs font-bold tracking-wider mb-4">
            بياناتك اليوم
          </p>
          <div className="flex flex-wrap gap-2.5 min-h-[160px] content-start">
            {items.map((item, i) => (
              <span
                key={item.chaos}
                className={`inline-flex items-center gap-2 rounded-lg border border-dashed px-3.5 py-2 text-xs font-medium transition-all duration-500 ${
                  step > i
                    ? "opacity-0 scale-75 border-navy/10 text-navy/30"
                    : "border-navy/20 bg-ivory text-navy/60"
                }`}
                style={{ rotate: `${(i % 3 === 0 ? -1 : 1) * (2 + (i % 2))}deg` }}
              >
                <span className="w-1.5 h-1.5 rounded-full bg-navy/25" />
                {item.chaos}
              </span>
            ))}
          </div>
        </div>

        {/* Middle arrow */}
        <div className="flex lg:flex-col items-center justify-center gap-3">
          <span
            className={`flex items-center justify-center w-11 h-11 rounded-full border-2 transition-all duration-500 rotate-90 lg:rotate-0 ${
              step > 0 && !ready
                ? "border-gold text-gold"
                : "border-navy/15 text-navy/30"
            }`}
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M19 12H5" />
              <path d="M11 6l-6 6 6 6" />
            </svg>
          </span>
          <span className="text-[10px] font-bold text-navy/35 whitespace-nowrap">
            جمع · تنظيم · تجهيز
          </span>
        </div>

        {/* System window */}
        <div
          className={`relative rounded-2xl border overflow-hidden transition-all duration-700 ${
            ready
              ? "border-gold/50 shadow-lg shadow-gold/15 ring-2 ring-gold/20"
              : "border-navy/10"
          } bg-ivory`}
        >
          <div className="flex items-center justify-between px-4 py-2.5 border-b border-navy/8 bg-white/60">
            <div className="flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-navy/15" />
              <span className="w-2 h-2 rounded-full bg-navy/15" />
              <span className="w-2 h-2 rounded-full bg-navy/15" />
            </div>
            <span className="text-[10px] font-bold text-navy/40 tracking-wider">
              AL BARON ERP — الإعداد
            </span>
          </div>
          <div className="p-4 flex flex-col gap-2 min-h-[216px]">
            {items.map((item, i) => (
              <div
                key={item.row}
                className={`flex items-center gap-2.5 h-8 rounded-lg bg-white border border-navy/8 px-3 transition-all duration-500 ${
                  step > i ? "opacity-100 translate-y-0" : "opacity-0 translate-y-2"
                }`}
              >
                <span
                  className={`flex items-center justify-center w-4 h-4 rounded-full transition-colors duration-500 ${
                    step > i ? "bg-gold text-white" : "bg-navy/10"
                  }`}
                >
                  <svg width="8" height="8" viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M10 2.5 4.8 9 2 6.4" />
                  </svg>
                </span>
                <span className="text-[11px] font-bold text-navy/75">
                  {item.row}
                </span>
              </div>
            ))}
          </div>

          {/* Ready badge */}
          <div
            className={`absolute top-3 left-3 flex items-center gap-1.5 rounded-full bg-gold text-white text-[10px] font-bold px-3 py-1.5 shadow-lg shadow-gold/30 transition-all duration-500 ${
              ready ? "opacity-100 scale-100" : "opacity-0 scale-75"
            }`}
          >
            <svg width="11" height="11" viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
              <path d="M10 2.5 4.8 9 2 6.4" />
            </svg>
            جاهز للتشغيل
          </div>
        </div>
      </div>

      {/* Progress + status */}
      <div className="mt-10 pt-6 border-t border-navy/8">
        <div className="h-1.5 rounded-full bg-navy/10 overflow-hidden mb-5">
          <div
            className="h-full bg-gold rounded-full transition-all duration-700 ease-out"
            style={{ width: `${progress}%` }}
          />
        </div>
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3 min-h-6">
            {ready ? (
              <>
                <span className="flex items-center justify-center w-6 h-6 rounded-full bg-gold text-white shrink-0">
                  <svg width="12" height="12" viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M10 2.5 4.8 9 2 6.4" />
                  </svg>
                </span>
                <p className="text-gold-dark font-bold text-sm animate-fade-in">
                  النظام جاهز للتشغيل الفعلي — بيانات مدققة وفريق مدرّب.
                </p>
              </>
            ) : (
              <>
                <span className="w-2.5 h-2.5 rounded-full bg-gold animate-pulse shrink-0" />
                <p key={step} className="text-navy/60 text-sm animate-fade-in">
                  {items[Math.min(step, items.length - 1)].caption}
                </p>
              </>
            )}
          </div>
          <div className="flex items-center gap-2 shrink-0">
            {items.map((_, i) => (
              <span
                key={i}
                className={`h-1.5 rounded-full transition-all duration-500 ${
                  step > i ? "w-4 bg-navy/40" : step === i ? "w-7 bg-gold" : "w-4 bg-navy/15"
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
