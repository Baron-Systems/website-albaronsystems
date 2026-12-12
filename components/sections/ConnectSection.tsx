"use client";

import React, { useEffect, useRef, useState } from "react";

const flowSteps = [
  "العميل",
  "الموقع / المنصة",
  "الطلب",
  "النظام الداخلي",
  "المخزون / المبيعات / المتابعة",
];

export default function ConnectSection() {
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
      id="connect"
      className="relative py-24 lg:py-32 bg-white overflow-hidden"
    >
      <div className="mx-auto max-w-[1400px] px-6 lg:px-10">
        <div className="flex flex-col lg:flex-row lg:items-center gap-14 lg:gap-16">
          {/* Text Content */}
          <div
            className={`lg:w-[40%] transition-all duration-700 ${
              revealed ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
            }`}
          >
            <span className="inline-block text-gold font-bold text-xs tracking-[0.2em] mb-4">
              03 / CONNECT
            </span>
            <h2 className="text-navy font-extrabold text-3xl md:text-4xl lg:text-5xl leading-[1.15] mb-6">
              وجود رقمي يعمل مع أعمالك.
            </h2>
            <p className="text-navy/60 text-lg leading-relaxed mb-6">
              وجودك على الإنترنت يجب أن يكون جزءًا من أعمالك، وليس مجرد واجهة
              جميلة.
            </p>
            <ul className="flex flex-col gap-3 mb-8">
              {[
                "مواقع الشركات والمؤسسات",
                "المتاجر الإلكترونية والكتالوجات",
                "بوابات العملاء",
                "منصات الطلب والحجز",
                "ربط المواقع بالأنظمة الداخلية",
              ].map((item) => (
                <li
                  key={item}
                  className="flex items-center gap-3 text-navy/70 text-sm font-medium"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-gold shrink-0" />
                  {item}
                </li>
              ))}
            </ul>
            <p className="text-navy font-semibold text-lg leading-relaxed border-r-4 border-gold pr-4">
              موقعك، عملاؤك، طلباتك وبياناتك يمكن أن تكون أجزاء مترابطة من نفس
              المنظومة.
            </p>
          </div>

          {/* Real platforms showcase — single ready-made composition */}
          <div
            className={`lg:w-[60%] w-full transition-all duration-700 delay-150 ${
              revealed ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
            }`}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/digital-platform-showcase.png"
              alt="منصات رقمية حقيقية طوّرتها أنظمة البارون على أكثر من جهاز"
              draggable={false}
              className="w-full h-auto object-contain drop-shadow-[0_30px_60px_rgba(1,35,80,0.15)]"
            />

            {/* Flow — kept light so it doesn't compete with the visual */}
            <div className="mt-8 flex flex-wrap items-center justify-center gap-2 text-xs font-medium text-navy/35">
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
                    <span className="text-navy/20">←</span>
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
