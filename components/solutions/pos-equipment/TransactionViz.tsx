"use client";

import React, { useEffect, useRef, useState } from "react";
import { ils } from "@/lib/currency";

const backendChips = [
  { label: "المخزون", stat: "خصم صنف لحظيًا", step: 2 },
  { label: "الحسابات", stat: `قيد ${ils("+٢٤٠")}`, step: 3 },
  { label: "التقرير", stat: "مبيعات اليوم محدّثة", step: 4 },
];

const stepDurations = [1500, 1700, 1100, 1100, 1700, 3000];
const stepCaptions = [
  "قراءة الباركود — الصنف يُعرَّف فورًا.",
  `البيع يتم — فاتورة #٧٧٤ بإجمالي ${ils("٢٤٠")}.`,
  "المخزون يتحدث — الصنف يُخصم في اللحظة نفسها.",
  "الحسابات تسجل القيد تلقائيًا.",
  "التقرير ينعكس — مبيعات اليوم محدّثة.",
  "محطة كاملة: من المسح إلى التقرير — بلا خطوة يدوية.",
];

export default function TransactionViz() {
  const [step, setStep] = useState(0);
  const [running, setRunning] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const done = step === stepCaptions.length - 1;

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
      () => setStep((s) => (s + 1) % stepCaptions.length),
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
          POS STATION
        </span>
        <span className="text-[11px] font-bold text-navy/40">فرع الرئيسي</span>
      </div>

      <div className="flex flex-col lg:flex-row items-center gap-10 lg:gap-14">
        {/* Station side */}
        <div className="w-full max-w-[340px] shrink-0 flex flex-col gap-4">
          {/* Product card being scanned */}
          <div
            className={`relative rounded-xl border p-3.5 overflow-hidden transition-all duration-500 ${
              step === 0
                ? "border-gold bg-ivory shadow-md shadow-gold/15"
                : "border-navy/10 bg-ivory"
            }`}
          >
            <div className="flex items-center justify-between mb-2">
              <span className="text-[11px] font-bold text-navy/60">
                صنف #٣٣١
              </span>
              <span
                className={`text-[10px] font-bold rounded px-2 py-0.5 transition-all duration-300 ${
                  step >= 1
                    ? "bg-gold/15 text-gold-dark opacity-100"
                    : "opacity-0"
                }`}
              >
                تم المسح
              </span>
            </div>
            {/* Barcode */}
            <div className="relative flex items-stretch gap-[3px] h-9">
              {[3, 1, 2, 1, 3, 2, 1, 3, 1, 2, 3, 1, 2, 2, 1, 3].map((w, i) => (
                <span
                  key={i}
                  className="bg-navy/70 rounded-[1px]"
                  style={{ width: `${w * 2}px` }}
                />
              ))}
              {/* Scan beam */}
              <span
                className={`absolute top-0 bottom-0 w-[3px] rounded-full bg-gold shadow-[0_0_12px_rgba(179,137,66,0.9)] transition-all duration-[1300ms] ease-in-out ${
                  step === 0 ? "opacity-100 left-[94%]" : "opacity-0 left-[2%]"
                }`}
              />
            </div>
          </div>

          {/* POS screen */}
          <div className="rounded-xl overflow-hidden bg-navy shadow-lg shadow-navy/20">
            <div className="flex items-center justify-between px-4 py-2.5 border-b border-white/10">
              <span className="text-[10px] font-bold text-white/50 tracking-wider">
                AL BARON POS
              </span>
              <span className="flex items-center gap-1 text-[9px] font-bold text-gold">
                <span className="w-1.5 h-1.5 rounded-full bg-gold animate-pulse" />
                متصل
              </span>
            </div>
            <div className="p-4 min-h-[118px]">
              {/* Ghost rows */}
              <div className="h-8 rounded-lg border border-dashed border-white/15 mb-2" />
              {/* Sold item row */}
              <div
                className={`h-8 rounded-lg flex items-center justify-between px-3 mb-2 transition-all duration-500 ${
                  step >= 1
                    ? "bg-white/10 opacity-100 translate-y-0"
                    : "opacity-0 translate-y-2"
                }`}
              >
                <span className="text-[11px] font-bold text-white">
                  صنف #٣٣١
                </span>
                <span className="text-[11px] font-bold text-gold-light">
                  {ils("٢٤٠")}
                </span>
              </div>
              <div className="h-8 rounded-lg border border-dashed border-white/15" />
            </div>
            {/* Total bar */}
            <div
              className={`flex items-center justify-between px-4 py-3 border-t transition-colors duration-500 ${
                step >= 1 ? "border-gold/40 bg-gold/10" : "border-white/10"
              }`}
            >
              <span className="text-[11px] font-bold text-white/60">
                الإجمالي
              </span>
              <span
                className={`text-sm font-extrabold transition-colors duration-500 ${
                  step >= 1 ? "text-gold" : "text-white/30"
                }`}
              >
                {step >= 1 ? ils("٢٤٠") : "—"}
              </span>
            </div>
          </div>

          {/* Receipt */}
          <div
            className={`mx-6 overflow-hidden transition-all duration-700 ${
              step >= 4 ? "max-h-20 opacity-100" : "max-h-0 opacity-0"
            }`}
          >
            <div className="rounded-b-lg bg-ivory border border-t-0 border-navy/10 px-4 py-3 text-center">
              <div className="border-t border-dashed border-navy/20 pt-2">
                <span className="text-[10px] font-bold text-navy/60">
                  {`فاتورة #٧٧٤ — ${ils("٢٤٠")}`}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Backend reflection side */}
        <div className="flex-1 w-full">
          <p className="text-navy/40 text-xs font-bold tracking-wider mb-5">
            ينعكس مباشرة على
          </p>
          <div className="flex flex-col gap-3.5">
            {backendChips.map((chip) => {
              const lit = step >= chip.step;
              return (
                <div
                  key={chip.label}
                  className={`flex items-center gap-4 rounded-xl border px-5 py-4 transition-all duration-500 ${
                    lit
                      ? "border-navy bg-navy text-white shadow-md"
                      : "border-navy/10 bg-ivory text-navy/45"
                  }`}
                >
                  <span
                    className={`w-2.5 h-2.5 rounded-full shrink-0 transition-colors duration-500 ${
                      lit ? "bg-gold" : "bg-navy/15"
                    }`}
                  />
                  <span className="font-bold text-sm md:text-base flex-1">
                    {chip.label}
                  </span>
                  <span
                    className={`text-xs font-bold transition-colors duration-500 ${
                      lit ? "text-gold-light" : "text-navy/30"
                    }`}
                  >
                    {chip.stat}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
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
          {stepCaptions.map((_, i) => (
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
