"use client";

import React, { useEffect, useRef, useState } from "react";

const flowSteps = ["مسح", "بيع", "مخزون", "حسابات", "تقرير"];

export default function EquipSection() {
  const [revealed, setRevealed] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setRevealed(true);
          observer.disconnect();
        }
      },
      { threshold: 0.1, rootMargin: "-80px" }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="equip"
      className="relative py-24 lg:py-32 bg-navy overflow-hidden"
    >
      {/* Subtle pattern */}
      <div className="absolute inset-0 opacity-[0.04]">
        <div
          className="w-full h-full"
          style={{
            backgroundImage:
              "radial-gradient(circle at 1px 1px, #f7f6f3 1px, transparent 0)",
            backgroundSize: "48px 48px",
          }}
        />
      </div>

      <div className="relative z-10 mx-auto max-w-[1400px] px-6 lg:px-10">
        <div className="flex flex-col lg:flex-row lg:items-center gap-14 lg:gap-16">
          {/* Text Content */}
          <div
            className={`lg:w-[40%] transition-all duration-700 ${
              revealed ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
            }`}
          >
            <span className="inline-block text-gold font-bold text-xs tracking-[0.2em] mb-4">
              04 / EQUIP
            </span>
            <h2 className="text-white font-extrabold text-3xl md:text-4xl lg:text-5xl leading-[1.15] mb-6">
              الأجهزة والنظام والعمليات… تعمل معًا.
            </h2>
            <p className="text-white/50 text-lg leading-relaxed mb-8">
              نبني بيئة عمل متكاملة تجمع البرمجيات والأجهزة والتشغيل.
            </p>
            <ul className="flex flex-col gap-3">
              {[
                "أنظمة وأجهزة نقاط البيع",
                "طابعات الفواتير وقارئات الباركود",
                "تجهيز محطات العمل",
                "ربط المواقع والفروع",
                "إعداد الأصناف والأسعار",
                "التشغيل والتدريب",
              ].map((item) => (
                <li
                  key={item}
                  className="flex items-center gap-3 text-white/60 text-sm font-medium"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-gold shrink-0" />
                  {item}
                </li>
              ))}
            </ul>
          </div>

          {/* Real POS environment — one complete composition */}
          <div
            className={`lg:w-[60%] w-full transition-all duration-700 delay-150 ${
              revealed ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
            }`}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/pos-system-main.png"
              alt="بيئة نقاط بيع متكاملة من أنظمة البارون — شاشة النظام وقارئ الباركود وطابعة الفواتير والدرج النقدي"
              draggable={false}
              className="w-full h-auto object-contain drop-shadow-[0_30px_60px_rgba(0,0,0,0.35)]"
            />

            {/* Flow — kept light so it doesn't compete with the visual */}
            <div className="mt-8 flex flex-wrap items-center justify-center gap-2 text-xs font-medium text-white/35">
              {flowSteps.map((step, i) => (
                <React.Fragment key={step}>
                  <span
                    className={
                      i === flowSteps.length - 1 ? "text-gold" : undefined
                    }
                  >
                    {step}
                  </span>
                  {i < flowSteps.length - 1 && (
                    <span className="text-white/20">←</span>
                  )}
                </React.Fragment>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
