"use client";

import React, { useEffect, useRef, useState } from "react";
import { ils } from "@/lib/currency";

const outputs = [
  { label: "المخزون", stat: "خصم صنفين" },
  { label: "المبيعات", stat: ils("+٣٤٠") },
  { label: "المتابعة", stat: "إشعار فوري" },
];

const stepDurations = [1700, 900, 1700, 900, 2100, 3000];
const stepCaptions = [
  "العميل يطلب من هاتفه — بلا اتصال أو رسالة.",
  "الطلب يدخل النظام مباشرة.",
  "النظام يستقبله ويعالجه في اللحظة نفسها.",
  "ينعكس تلقائيًا على الأقسام المتصلة.",
  "المخزون والمبيعات والمتابعة تتحدث فورًا.",
  "من شاشة العميل إلى داخل عملك — دون إدخال يدوي.",
];

export default function DeviceFlowViz() {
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
          DIGITAL EXPERIENCE
        </span>
        <span className="flex items-center gap-1.5 text-[11px] font-bold text-gold">
          <span className="w-2 h-2 rounded-full bg-gold animate-pulse" />
          مباشر
        </span>
      </div>

      {/* Vertical flow */}
      <div className="flex flex-col items-center">
        {/* Phone mockup */}
        <div className="relative w-[172px] rounded-[30px] border-2 border-navy/15 bg-white p-2 shadow-lg shadow-navy/10">
          <div className="relative rounded-[22px] bg-ivory overflow-hidden h-[280px] p-3">
            {/* Status bar */}
            <div className="flex items-center justify-between mb-3">
              <span className="text-[8px] font-bold text-navy/50">٩:٤١</span>
              <span className="w-10 h-2 rounded-full bg-navy/10" />
            </div>
            {/* Order toast */}
            <div
              className={`absolute top-8 right-2 left-2 z-10 rounded-lg bg-navy text-white text-[10px] font-bold text-center py-2 transition-all duration-500 ${
                step >= 1 ? "opacity-100 translate-y-0" : "opacity-0 -translate-y-3"
              }`}
            >
              تم إرسال الطلب #٥١٢
            </div>
            {/* Product card */}
            <div className="rounded-xl bg-white border border-navy/8 p-2.5 shadow-sm">
              <div className="h-16 rounded-lg bg-navy/8 mb-2.5 flex items-center justify-center">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#012350" strokeOpacity="0.3" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="3" y="3" width="18" height="18" rx="2" />
                  <circle cx="9" cy="9" r="2" />
                  <path d="m21 15-4.5-4.5L6 21" />
                </svg>
              </div>
              <div className="h-2 w-3/4 rounded bg-navy/10 mb-1.5" />
              <div className="flex items-center justify-between mb-2.5">
                <span className="text-[10px] font-bold text-navy">{ils("٢٤٠")}</span>
                <span className="text-[8px] text-navy/40">متوفر</span>
              </div>
              <div
                className={`rounded-lg text-center text-[11px] font-bold py-2 transition-all duration-300 ${
                  step === 0
                    ? "bg-gold text-white animate-pulse"
                    : step >= 1
                      ? "bg-navy text-white"
                      : "bg-gold text-white"
                }`}
              >
                اطلب الآن
              </div>
            </div>
          </div>
        </div>

        {/* Connector: phone → system */}
        <div className="relative w-0.5 h-9 bg-navy/10 rounded-full overflow-hidden my-1">
          <div
            className={`absolute inset-0 bg-gold rounded-full transition-transform duration-500 origin-top ${
              step >= 1 ? "scale-y-100" : "scale-y-0"
            }`}
          />
        </div>

        {/* System node */}
        <div
          className={`relative flex items-center justify-center w-20 h-20 md:w-24 md:h-24 rounded-full border-2 transition-all duration-500 ${
            step >= 2
              ? "bg-navy border-gold text-gold shadow-lg shadow-gold/25 scale-105"
              : "bg-white border-navy/15 text-navy/35"
          }`}
        >
          <svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
            <rect x="2" y="3" width="20" height="5" rx="1.5" />
            <rect x="2" y="10" width="20" height="5" rx="1.5" />
            <rect x="2" y="17" width="20" height="5" rx="1.5" />
            <path d="M6 5.5h.01M6 12.5h.01M6 19h.01" />
          </svg>
          <span className="absolute -bottom-7 text-xs font-bold text-navy whitespace-nowrap">
            النظام
          </span>
        </div>

        {/* Connector: system → rail */}
        <div className="relative w-0.5 h-8 bg-navy/10 rounded-full overflow-hidden mt-7">
          <div
            className={`absolute inset-0 bg-gold rounded-full transition-transform duration-500 origin-top ${
              step >= 3 ? "scale-y-100" : "scale-y-0"
            }`}
          />
        </div>

        {/* Fan-out rail + outputs */}
        <div className="w-full max-w-[520px]">
          <div className="relative mx-[16.66%]">
            {/* Rail */}
            <div className="h-px bg-navy/10 overflow-visible">
              <div
                className={`absolute inset-0 bg-gold transition-transform duration-500 origin-center ${
                  step >= 3 ? "scale-x-100" : "scale-x-0"
                }`}
              />
            </div>
            {/* Stubs */}
            {[0, 50, 100].map((pos) => (
              <span
                key={pos}
                className={`absolute top-0 w-px h-4 bg-gold transition-opacity duration-500 ${
                  step >= 3 ? "opacity-100" : "opacity-0"
                }`}
                style={{ right: `${pos}%` }}
              />
            ))}
          </div>

          {/* Output chips */}
          <div className="grid grid-cols-3 gap-2 md:gap-3 pt-4">
            {outputs.map((o) => (
              <div
                key={o.label}
                className={`rounded-xl border px-2 py-3 text-center transition-all duration-500 ${
                  step >= 4
                    ? "border-navy bg-navy text-white shadow-md"
                    : "border-navy/10 bg-ivory text-navy/45"
                }`}
              >
                <div className="text-xs md:text-sm font-bold mb-1">{o.label}</div>
                <div
                  className={`text-[10px] md:text-[11px] font-semibold transition-colors duration-500 ${
                    step >= 4 ? "text-gold-light" : "text-navy/30"
                  }`}
                >
                  {o.stat}
                </div>
              </div>
            ))}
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
