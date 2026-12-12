"use client";

import React, { useEffect, useRef, useState } from "react";
import { ils } from "@/lib/currency";

const stages = [
  {
    key: "order",
    label: "الطلب",
    stat: "فاتورة #١٠٤٢",
    log: "طلب بيع جديد يُسجَّل مرة واحدة فقط — لا إدخال مكرر.",
  },
  {
    key: "inventory",
    label: "المخزون",
    stat: "٤٢٩ صنف متاح",
    log: "الكميات تُخصم من المخزون في اللحظة نفسها.",
  },
  {
    key: "accounts",
    label: "الحسابات",
    stat: ils("+١٢٬٤٥٠"),
    log: "القيد المحاسبي يُنشأ تلقائيًا دون تدخل يدوي.",
  },
  {
    key: "customer",
    label: "العميل",
    stat: "الذمم محدّثة",
    log: "رصيد العميل وسجلّه يتحدّثان فورًا.",
  },
  {
    key: "report",
    label: "التقرير",
    stat: "يعكس النتيجة",
    log: "العملية تظهر في التقارير ولوحات المتابعة لحظيًا.",
  },
];

const STEP_MS = 1900;
const DONE_MS = 2800;
const arabicNums = ["١", "٢", "٣", "٤", "٥"];

function StageIcon({ type }: { type: string }) {
  const props = {
    width: 22,
    height: 22,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.8,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
  };
  switch (type) {
    case "order":
      return (
        <svg {...props}>
          <path d="M6 2h8l4 4v16H6z" />
          <path d="M14 2v4h4" />
          <path d="M9 12h6M9 16h6" />
        </svg>
      );
    case "inventory":
      return (
        <svg {...props}>
          <path d="M21 8l-9-5-9 5v8l9 5 9-5V8z" />
          <path d="M3 8l9 5 9-5" />
          <path d="M12 13v8" />
        </svg>
      );
    case "accounts":
      return (
        <svg {...props}>
          <rect x="5" y="2" width="14" height="20" rx="2" />
          <path d="M8.5 6.5h7" />
          <path d="M8.5 11.5h.01M12 11.5h.01M15.5 11.5h.01M8.5 15.5h.01M12 15.5h.01M15.5 15.5h.01M8.5 19h.01M12 19h.01M15.5 19h.01" />
        </svg>
      );
    case "customer":
      return (
        <svg {...props}>
          <circle cx="12" cy="8" r="4" />
          <path d="M4.5 21c.8-3.8 3.9-5.5 7.5-5.5s6.7 1.7 7.5 5.5" />
        </svg>
      );
    case "report":
      return (
        <svg {...props}>
          <path d="M3 20h18" />
          <path d="M7 20v-6" />
          <path d="M12 20V9" />
          <path d="M17 20V4" />
        </svg>
      );
    default:
      return null;
  }
}

export default function SalesFlowViz() {
  const [step, setStep] = useState(0);
  const [running, setRunning] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const finished = step >= stages.length;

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
      () => setStep((s) => (s >= stages.length ? 0 : s + 1)),
      finished ? DONE_MS : STEP_MS
    );
    return () => clearTimeout(timer);
  }, [step, running, finished]);

  return (
    <div
      ref={rootRef}
      className="relative mx-auto max-w-[1100px] rounded-3xl border border-navy/8 bg-white p-6 md:p-10 shadow-xl shadow-navy/5"
    >
      {/* Panel header */}
      <div className="flex items-center justify-between mb-10 md:mb-12">
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded-full bg-red-400" />
          <div className="w-3 h-3 rounded-full bg-yellow-400" />
          <div className="w-3 h-3 rounded-full bg-green-400" />
        </div>
        <span className="text-navy/30 text-xs font-medium tracking-wide">
          AL BARON ERP
        </span>
        <span className="flex items-center gap-1.5 text-[11px] font-bold text-gold">
          <span className="w-2 h-2 rounded-full bg-gold animate-pulse" />
          مباشر
        </span>
      </div>

      {/* Pipeline */}
      <div className="flex flex-col md:flex-row md:items-start">
        {stages.map((stage, i) => {
          const isActive = step === i;
          const isDone = step > i;
          const connectorFilled = step > i; // connector i leads from stage i to i+1
          return (
            <React.Fragment key={stage.key}>
              {/* Stage node */}
              <div className="flex md:flex-col items-center gap-4 md:gap-0 md:flex-1">
                <div className="relative shrink-0">
                  <div
                    className={`flex items-center justify-center w-14 h-14 md:w-16 md:h-16 lg:w-[72px] lg:h-[72px] rounded-full border-2 transition-all duration-500 ${
                      isActive
                        ? "bg-navy border-gold text-gold scale-110 shadow-lg shadow-gold/25"
                        : isDone
                          ? "bg-navy border-navy text-white"
                          : "bg-white border-navy/10 text-navy/30"
                    }`}
                  >
                    <StageIcon type={stage.key} />
                  </div>
                  {/* Done check badge */}
                  <span
                    className={`absolute -top-1 -left-1 flex items-center justify-center w-5 h-5 rounded-full bg-gold text-white transition-all duration-400 ${
                      isDone ? "opacity-100 scale-100" : "opacity-0 scale-50"
                    }`}
                  >
                    <svg width="10" height="10" viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M10 2.5 4.8 9 2 6.4" />
                    </svg>
                  </span>
                </div>

                <div className="flex flex-col md:items-center md:mt-4 min-w-0">
                  <span
                    className={`text-sm md:text-base font-bold transition-colors duration-500 ${
                      isActive || isDone ? "text-navy" : "text-navy/40"
                    }`}
                  >
                    {stage.label}
                  </span>
                  <span
                    className={`mt-1.5 text-[11px] font-bold rounded-md px-2.5 py-1 transition-all duration-500 ${
                      isActive
                        ? "bg-gold/15 text-gold-dark opacity-100 translate-y-0"
                        : isDone
                          ? "bg-navy/5 text-navy/55 opacity-100 translate-y-0"
                          : "opacity-0 translate-y-1"
                    }`}
                  >
                    {stage.stat}
                  </span>
                </div>
              </div>

              {/* Connector */}
              {i < stages.length - 1 && (
                <div className="relative w-0.5 h-9 ms-[27px] my-2 md:my-0 md:ms-0 md:h-0.5 md:flex-1 md:mt-9 bg-navy/10 rounded-full overflow-visible">
                  {/* Fill */}
                  <div
                    className={`absolute inset-0 bg-gold rounded-full transition-transform duration-700 ease-out origin-top md:origin-right ${
                      connectorFilled
                        ? "scale-y-100 md:scale-x-100"
                        : "scale-y-0 md:scale-x-0"
                    }`}
                  />
                  {/* Traveling pulse dot at leading edge */}
                  <span
                    className={`absolute w-2.5 h-2.5 rounded-full bg-gold-light shadow-[0_0_10px_rgba(179,137,66,0.9)] transition-opacity duration-300 bottom-0 left-1/2 -translate-x-1/2 translate-y-1/2 md:bottom-auto md:left-0 md:top-1/2 md:-translate-y-1/2 md:translate-x-0 ${
                      connectorFilled && step - 1 === i && !finished
                        ? "opacity-100"
                        : "opacity-0"
                    }`}
                  />
                </div>
              )}
            </React.Fragment>
          );
        })}
      </div>

      {/* Status line */}
      <div className="mt-10 md:mt-12 pt-6 border-t border-navy/8 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-3 min-h-6">
          {finished ? (
            <>
              <span className="flex items-center justify-center w-6 h-6 rounded-full bg-gold text-white shrink-0">
                <svg width="12" height="12" viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M10 2.5 4.8 9 2 6.4" />
                </svg>
              </span>
              <p className="text-gold-dark font-bold text-sm animate-fade-in">
                اكتملت العملية — كل قسم لديه أحدث البيانات.
              </p>
            </>
          ) : (
            <>
              <span className="w-2.5 h-2.5 rounded-full bg-gold animate-pulse shrink-0" />
              <p key={step} className="text-navy/60 text-sm animate-fade-in">
                <span className="font-bold text-navy">
                  {stages[Math.min(step, stages.length - 1)].label}:
                </span>{" "}
                {stages[Math.min(step, stages.length - 1)].log}
              </p>
            </>
          )}
        </div>

        {/* Step counter */}
        <div className="flex items-center gap-2 shrink-0">
          {stages.map((stage, i) => (
            <span
              key={stage.key}
              className={`h-1.5 rounded-full transition-all duration-500 ${
                step > i || (finished && true)
                  ? "w-7 bg-gold"
                  : step === i
                    ? "w-7 bg-navy"
                    : "w-4 bg-navy/15"
              }`}
            />
          ))}
          <span className="ms-2 text-xs font-bold text-navy/40">
            {finished ? "٥ / ٥" : `${arabicNums[Math.min(step, 4)]} / ٥`}
          </span>
        </div>
      </div>
    </div>
  );
}
