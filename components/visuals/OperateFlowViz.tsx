"use client";

import React, { useRef } from "react";
import useScrollProgress from "@/lib/useScrollProgress";

const beforeItems = [
  { label: "Excel", x: "6%", y: "6%", r: -6 },
  { label: "ملفات", x: "52%", y: "0%", r: 4 },
  { label: "أصناف", x: "14%", y: "42%", r: -3 },
  { label: "مستخدمون", x: "54%", y: "48%", r: 5 },
  { label: "مخزون", x: "10%", y: "78%", r: 3 },
];

const prepSteps = [
  "تنظيف البيانات",
  "إعداد المخزون",
  "إنشاء المستخدمين",
  "ضبط الصلاحيات",
  "التحقق من الأرصدة",
  "تدريب الفريق",
];

const readyItems = [
  "البيانات جاهزة",
  "المخزون جاهز",
  "المستخدمون جاهزون",
  "الصلاحيات جاهزة",
];

const Chevron = ({ className = "" }: { className?: string }) => (
  <svg
    width="22"
    height="22"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2.5"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
    aria-hidden="true"
  >
    <path d="M15 18l-6-6 6-6" />
  </svg>
);

/**
 * Operate visual — one open transformation scene (no card):
 * قبل → أثناء التجهيز → جاهز للتشغيل, scroll-driven.
 */
export default function OperateFlowViz({
  className = "",
}: {
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const progress = useScrollProgress(ref);

  const settle = Math.min(1, progress / 0.45);
  const prepCount = Math.round(
    Math.min(1, Math.max(0, (progress - 0.12) / 0.5)) * prepSteps.length
  );
  const readyCount = Math.floor(
    Math.min(1, Math.max(0, (progress - 0.6) / 0.3)) * (readyItems.length + 0.9)
  );
  const systemReady = progress > 0.9;

  return (
    <div ref={ref} className={className}>
      {/* Journey track */}
      <div className="relative h-[3px] rounded-full bg-navy/8 mb-10">
        <div
          className="absolute inset-y-0 right-0 rounded-full bg-gold"
          style={{ width: `${progress * 100}%` }}
        />
        <span
          className="absolute top-1/2 w-3 h-3 rounded-full bg-gold ring-4 ring-gold/15"
          style={{
            right: `calc(${progress * 100}% - 6px)`,
            transform: "translateY(-50%)",
          }}
        />
      </div>

      {/* Three linked stages — RTL flows right → left */}
      <div className="grid grid-cols-1 sm:grid-cols-[1fr_auto_1.15fr_auto_1fr] gap-10 sm:gap-4 sm:items-start">
        {/* قبل — scattered elements settling */}
        <div>
          <p className="text-red-400 text-xs font-extrabold mb-5 text-center">
            قبل
          </p>
          <div className="relative h-[190px] sm:h-[290px]">
            {beforeItems.map((item) => (
              <span
                key={item.label}
                className="absolute px-4 py-2.5 rounded-xl bg-red-50 border border-red-100 text-red-600 text-sm font-semibold whitespace-nowrap"
                style={{
                  left: item.x,
                  top: item.y,
                  transform: `rotate(${item.r * (1 - settle)}deg) scale(${
                    1 - settle * 0.06
                  })`,
                  opacity: 1 - settle * 0.4,
                  transition: "transform 0.3s, opacity 0.3s",
                }}
              >
                {item.label}
              </span>
            ))}
          </div>
        </div>

        {/* Flow chevron */}
        <div className="hidden sm:flex items-center justify-center self-stretch text-navy/15">
          <Chevron className="w-7 h-7" />
        </div>
        <div className="sm:hidden flex justify-center -my-4 text-navy/20">
          <Chevron className="w-5 h-5 -rotate-90" />
        </div>

        {/* أثناء التجهيز — steps activating */}
        <div>
          <p className="text-gold text-xs font-extrabold mb-5 text-center">
            أثناء التجهيز
          </p>
          <div className="flex flex-col gap-2.5">
            {prepSteps.map((step, i) => {
              const active = i < prepCount;
              return (
                <div
                  key={step}
                  className={`flex items-center gap-3 px-4 py-2.5 rounded-xl border text-sm font-semibold transition-all duration-300 ${
                    active
                      ? "bg-gold/10 border-gold/30 text-navy"
                      : "bg-gray-50 border-gray-100 text-navy/30"
                  }`}
                >
                  <span
                    className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold transition-colors duration-300 shrink-0 ${
                      active
                        ? "bg-gold text-white"
                        : "bg-gray-200 text-gray-400"
                    }`}
                  >
                    {active ? "✓" : i + 1}
                  </span>
                  {step}
                </div>
              );
            })}
          </div>
        </div>

        <div className="hidden sm:flex items-center justify-center self-stretch text-navy/15">
          <Chevron className="w-7 h-7" />
        </div>
        <div className="sm:hidden flex justify-center -my-4 text-navy/20">
          <Chevron className="w-5 h-5 -rotate-90" />
        </div>

        {/* جاهز للتشغيل — green outcome */}
        <div>
          <p className="text-green-600 text-xs font-extrabold mb-5 text-center">
            جاهز للتشغيل
          </p>
          <div className="flex flex-col gap-2.5">
            {readyItems.map((item, i) => {
              const on = i < readyCount;
              return (
                <div
                  key={item}
                  className={`flex items-center gap-3 px-4 py-2.5 rounded-xl border text-sm font-semibold transition-all duration-500 ${
                    on
                      ? "bg-green-50 border-green-200 text-green-800 opacity-100 translate-y-0"
                      : "border-dashed border-gray-200 text-navy/25 opacity-60 translate-y-1"
                  }`}
                >
                  <span
                    className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold shrink-0 transition-colors duration-500 ${
                      on ? "bg-green-500 text-white" : "bg-gray-200 text-gray-400"
                    }`}
                  >
                    ✓
                  </span>
                  {item}
                </div>
              );
            })}

            {/* The headline outcome — emphatic green */}
            <div
              className={`flex items-center gap-3 px-4 py-3.5 rounded-xl border text-sm font-extrabold transition-all duration-500 ${
                systemReady
                  ? "bg-green-500 border-green-500 text-white shadow-lg shadow-green-500/25 scale-100"
                  : "border-dashed border-gray-200 text-navy/25 opacity-60 scale-[0.99]"
              }`}
            >
              <span
                className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold shrink-0 transition-colors duration-500 ${
                  systemReady ? "bg-white text-green-600" : "bg-gray-200 text-gray-400"
                }`}
              >
                ✓
              </span>
              النظام جاهز للتشغيل
            </div>
          </div>
        </div>
      </div>

      {/* Statement — outside the scene, not inside a card */}
      <p className="mt-12 text-center text-navy font-extrabold text-xl md:text-2xl leading-snug">
        ما بنعطيك النظام ونتركك.{" "}
        <span className="text-gold">بنساعدك تشغّله صح.</span>
      </p>
    </div>
  );
}
