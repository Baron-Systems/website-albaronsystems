"use client";

import React, { useRef } from "react";
import useScrollProgress from "@/lib/useScrollProgress";
import { ils } from "@/lib/currency";

const resultMetrics = [
  { label: "الوصول", value: "١٢٫٤ ألف" },
  { label: "Leads", value: "٨٩٢" },
  { label: "التحويل", value: "١٨٪" },
  { label: "المبيعات", value: "٣٤٠" },
];

function PhaseLabel({ children }: { children: string }) {
  return (
    <p className="text-gold text-[11px] font-extrabold tracking-wide mb-3">
      {children}
    </p>
  );
}

/**
 * Grow visual — one connected campaign journey:
 * content → conversion touchpoints → sale & result,
 * drawn along a single gold path that fills with scroll.
 */
export default function GrowJourneyViz({
  className = "",
}: {
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const progress = useScrollProgress(ref);

  const phase2 = Math.min(1, Math.max(0, (progress - 0.3) / 0.25));
  const phase3 = Math.min(1, Math.max(0, (progress - 0.62) / 0.3));

  return (
    <div ref={ref} className={`relative ${className}`}>
      {/* Desktop — curved journey path drawn with scroll */}
      <svg
        aria-hidden="true"
        className="absolute inset-0 w-full h-full pointer-events-none hidden sm:block"
        viewBox="0 0 100 100"
        preserveAspectRatio="none"
      >
        <path
          d="M86,18 C74,14 66,30 58,42 C50,54 36,58 26,64 C18,69 12,75 8,80"
          fill="none"
          stroke="#012350"
          strokeOpacity="0.08"
          strokeWidth="1.5"
          vectorEffect="non-scaling-stroke"
        />
        <path
          d="M86,18 C74,14 66,30 58,42 C50,54 36,58 26,64 C18,69 12,75 8,80"
          fill="none"
          stroke="#b38942"
          strokeWidth="1.5"
          strokeLinecap="round"
          pathLength={1}
          strokeDasharray="1"
          strokeDashoffset={1 - progress}
          vectorEffect="non-scaling-stroke"
        />
      </svg>

      {/* Mobile — vertical journey track on the start edge */}
      <div
        aria-hidden="true"
        className="sm:hidden absolute top-1 bottom-1 right-2 w-px bg-navy/10 rounded-full"
      >
        <div
          className="absolute top-0 right-0 w-full bg-gold rounded-full"
          style={{ height: `${progress * 100}%` }}
        />
      </div>

      <div className="flex flex-col gap-10 sm:block sm:h-[470px]">
        {/* Phase 1 — content & campaign */}
        <div className="relative sm:absolute sm:top-0 sm:right-0 sm:w-[37%] pe-6 sm:pe-0">
          <PhaseLabel>المحتوى والحملة</PhaseLabel>
          <div className="relative h-[170px]">
            {/* Sponsored post */}
            <div className="absolute top-0 left-0 w-[58%] rounded-xl bg-white border border-navy/8 shadow-lg shadow-navy/10 p-2.5 rotate-1">
              <div className="flex items-center gap-1.5 mb-2">
                <span className="w-3 h-3 rounded-full bg-gold" />
                <span className="h-1.5 w-10 rounded-full bg-navy/15" />
                <span className="ms-auto text-[7px] text-navy/30 font-bold">
                  إعلان
                </span>
              </div>
              <div className="h-12 rounded-md bg-gradient-to-bl from-navy to-navy-light relative overflow-hidden mb-2">
                <span className="absolute bottom-1.5 start-1.5 h-1.5 w-9 rounded-full bg-white/60" />
                <span className="absolute top-1.5 end-1.5 w-4 h-4 rounded-full bg-gold/80" />
              </div>
              <div className="flex items-center gap-1.5">
                <span className="h-1.5 w-8 rounded-full bg-navy/10" />
                <span className="ms-auto px-1.5 py-0.5 rounded-full bg-gold text-white text-[7px] font-bold">
                  اطلب الآن
                </span>
              </div>
            </div>

            {/* Video thumbnail */}
            <div className="absolute bottom-0 right-0 w-[46%] rounded-xl bg-navy shadow-lg shadow-navy/20 p-2.5 -rotate-2 flex items-center gap-2">
              <span className="w-7 h-7 rounded-full bg-gold flex items-center justify-center shrink-0">
                <svg width="9" height="9" viewBox="0 0 24 24" fill="#ffffff" className="translate-x-[0.5px]">
                  <path d="M8 5v14l11-7z" />
                </svg>
              </span>
              <div className="flex flex-col">
                <span className="text-white/70 text-[9px] font-semibold">
                  فيديو إعلاني
                </span>
                <span className="text-white/40 text-[8px]" dir="ltr">
                  0:30
                </span>
              </div>
            </div>

            {/* Landing page mini */}
            <div className="absolute bottom-[6%] left-[3%] w-[44%] rounded-lg bg-white border border-navy/8 shadow-md p-2 -rotate-1">
              <div className="flex items-center gap-1 mb-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-navy/15" />
                <span className="w-1.5 h-1.5 rounded-full bg-navy/15" />
                <span className="w-1.5 h-1.5 rounded-full bg-navy/15" />
                <span className="ms-auto h-1.5 w-8 rounded-full bg-navy/8" />
              </div>
              <div className="h-1.5 w-3/4 rounded-full bg-navy/15 mb-1" />
              <div className="h-1.5 w-1/2 rounded-full bg-navy/10 mb-1.5" />
              <span className="inline-block px-1.5 py-0.5 rounded-full bg-gold/15 text-gold text-[7px] font-bold">
                صفحة الهبوط
              </span>
            </div>
          </div>
        </div>

        {/* Phase 2 — conversion touchpoints */}
        <div
          className="relative sm:absolute sm:top-[38%] sm:left-[33%] sm:w-[31%] pe-6 sm:pe-0 transition-all duration-500"
          style={{
            opacity: 0.15 + phase2 * 0.85,
            transform: `translateY(${(1 - phase2) * 10}px)`,
          }}
        >
          <PhaseLabel>التحويل</PhaseLabel>
          <div className="flex flex-col gap-2.5">
            {/* Lead notification */}
            <div className="flex items-center gap-2.5 rounded-xl bg-white border border-navy/8 shadow-md px-3 py-2.5">
              <span className="w-6 h-6 rounded-full bg-gold/15 flex items-center justify-center shrink-0">
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="#b38942" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M18 8a6 6 0 0 0-12 0c0 7-3 9-3 9h18s-3-2-3-9" />
                  <path d="M13.7 21a2 2 0 0 1-3.4 0" />
                </svg>
              </span>
              <div className="flex flex-col">
                <span className="text-navy font-bold text-[11px]">
                  عميل محتمل جديد
                </span>
                <span className="text-navy/40 text-[9px]">قبل دقيقتين</span>
              </div>
            </div>

            {/* Inquiry bubble */}
            <div className="self-start max-w-[85%] rounded-2xl rounded-tr-sm bg-green-50 border border-green-100 px-3 py-2">
              <span className="text-green-800 text-[11px] font-semibold">
                وصل استفسار من العميل{" "}
                <span className="text-green-500" dir="ltr">
                  ✓✓
                </span>
              </span>
            </div>

            {/* Customer chip */}
            <div className="flex items-center gap-2.5 rounded-xl bg-white border border-navy/8 shadow-md px-3 py-2.5 w-fit">
              <span className="w-6 h-6 rounded-full bg-navy flex items-center justify-center shrink-0">
                <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="#ffffff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
                  <circle cx="12" cy="7" r="4" />
                </svg>
              </span>
              <span className="text-navy font-bold text-[11px]">
                عميل جديد تمت إضافته
              </span>
            </div>
          </div>
        </div>

        {/* Phase 3 — sale & result */}
        <div
          className="relative sm:absolute sm:bottom-0 sm:left-0 sm:w-[37%] pe-6 sm:pe-0 transition-all duration-500"
          style={{
            opacity: 0.15 + phase3 * 0.85,
            transform: `translateY(${(1 - phase3) * 10}px)`,
          }}
        >
          <PhaseLabel>النتيجة</PhaseLabel>
          <div className="rounded-2xl bg-white border border-navy/8 shadow-xl shadow-navy/10 p-3.5">
            <div className="flex items-center gap-2.5 mb-3">
              <span className="w-7 h-7 rounded-full bg-green-500 text-white flex items-center justify-center text-xs font-bold shrink-0">
                ✓
              </span>
              <span className="text-navy font-bold text-xs">
                تم تأكيد البيع
              </span>
              <span className="ms-auto text-gold font-extrabold text-base">
                {ils("١٬٢٥٠")}
              </span>
            </div>
            <div className="grid grid-cols-4 gap-1.5 border-t border-navy/5 pt-2.5">
              {resultMetrics.map((m) => (
                <div key={m.label} className="text-center">
                  <div className="text-navy font-bold text-[11px]" dir="auto">
                    {m.value}
                  </div>
                  <div className="text-navy/35 text-[8px] font-semibold mt-0.5">
                    {m.label}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
