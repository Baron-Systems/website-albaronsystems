"use client";

import React, { useEffect, useRef, useState } from "react";

const reasons = [
  {
    num: "01",
    title: "حل واحد بدل عدة جهات",
    desc: "الأنظمة، التكامل، التجهيز والتشغيل من جهة واحدة.",
  },
  {
    num: "02",
    title: "الحل يتكيف مع عملك",
    desc: "لا نفرض قالبًا واحدًا على الجميع.",
  },
  {
    num: "03",
    title: "نفكر تشغيليًا وليس برمجيًا فقط",
    desc: "نهتم بكيف سيعمل الحل داخل النشاط يوميًا.",
  },
  {
    num: "04",
    title: "نستمر بعد الإطلاق",
    desc: "التشغيل ليس نهاية المشروع.",
  },
];

export default function WhyAlBaronSection() {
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
      id="why-albaron"
      className="relative py-28 lg:py-36 bg-ivory overflow-hidden"
    >
      <div className="mx-auto max-w-[1400px] px-6 lg:px-10">
        {/* Header */}
        <div
          className={`mb-20 transition-all duration-700 ${
            revealed ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
          }`}
        >
          <h2 className="text-navy font-extrabold text-4xl md:text-5xl lg:text-6xl leading-[1.1] mb-6">
            لأننا لا نبدأ من النظام…
            <br />
            <span className="text-gold">نبدأ من عملك.</span>
          </h2>
        </div>

        {/* Reasons — large editorial layout, not small cards */}
        <div className="flex flex-col gap-12 lg:gap-16">
          {reasons.map((r, i) => (
            <div
              key={r.num}
              className={`flex flex-col md:flex-row gap-6 md:gap-10 items-start transition-all duration-700 ${
                revealed
                  ? "opacity-100 translate-y-0"
                  : "opacity-0 translate-y-10"
              }`}
              style={{ transitionDelay: `${i * 100}ms` }}
            >
              <span className="text-gold font-bold text-3xl md:text-4xl tracking-wider shrink-0 w-16">
                {r.num}
              </span>
              <div className="flex-1 border-t-2 border-navy/8 pt-6">
                <h3 className="text-navy font-bold text-xl md:text-2xl mb-3">
                  {r.title}
                </h3>
                <p className="text-navy/60 text-base leading-relaxed max-w-2xl">
                  {r.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
