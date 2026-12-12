"use client";

import React, { useEffect, useRef, useState } from "react";

const steps = [
  {
    num: "01",
    title: "نفهم",
    desc: "نفهم طبيعة العمل والتحديات والاحتياجات.",
  },
  {
    num: "02",
    title: "نصمم ونبني",
    desc: "نحدد الحل ونخصصه أو نطوره.",
  },
  {
    num: "03",
    title: "نجهز ونشغّل",
    desc: "نجهز البيانات والمستخدمين والتشغيل.",
  },
  {
    num: "04",
    title: "نستمر ونطوّر",
    desc: "دعم، متابعة وتطوير مستمر.",
  },
];

export default function HowWeWorkSection() {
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
      id="how-we-work"
      className="relative py-24 lg:py-32 bg-ivory overflow-hidden"
    >
      <div className="mx-auto max-w-[1400px] px-6 lg:px-10">
        {/* Header */}
        <div
          className={`text-center mb-14 transition-all duration-700 ${
            revealed ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
          }`}
        >
          <h2 className="text-navy font-extrabold text-4xl md:text-5xl lg:text-6xl mb-5">
            كيف نعمل معك
          </h2>
          <p className="text-navy/60 text-lg md:text-xl">
            من فهم احتياجك إلى تشغيل الحل وتطويره.
          </p>
        </div>

        {/* 4 compact stages */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-10">
          {steps.map((step, i) => (
            <div
              key={step.num}
              className={`relative flex flex-col gap-4 pt-6 border-t-2 border-navy/8 transition-all duration-700 ${
                revealed ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
              }`}
              style={{ transitionDelay: `${i * 120}ms` }}
            >
              <span className="text-gold font-bold text-3xl md:text-4xl tracking-wider">
                {step.num}
              </span>
              <h3 className="text-navy font-bold text-xl md:text-2xl">
                {step.title}
              </h3>
              <p className="text-navy/60 text-sm leading-relaxed">
                {step.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
