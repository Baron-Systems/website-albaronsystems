"use client";

import React, { useEffect, useRef } from "react";

const features = [
  "المبيعات",
  "المشتريات",
  "المخزون والمستودعات",
  "الحسابات",
  "نقاط البيع",
  "العملاء والموردون",
  "التحصيل والذمم",
  "التقارير ولوحات المعلومات",
  "الفروع",
  "التوزيع",
  "إدارة العمليات",
  "المتابعة والتحليل",
];

function useReveal() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("revealed");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1, rootMargin: "-80px" }
    );
    const items = el.querySelectorAll(".reveal");
    items.forEach((item) => observer.observe(item));
    return () => observer.disconnect();
  }, []);
  return ref;
}

export default function ManageSection() {
  const containerRef = useReveal();

  return (
    <section
      id="manage"
      className="relative py-24 lg:py-32 bg-white overflow-hidden"
    >
      <div ref={containerRef} className="mx-auto max-w-[1400px] px-6 lg:px-10">
        <div className="flex flex-col lg:flex-row lg:items-center gap-12 lg:gap-16">
          {/* Text Content */}
          <div className="lg:w-[40%] reveal">
            <span className="inline-block text-gold font-bold text-xs tracking-[0.2em] mb-4">
              01 / MANAGE
            </span>
            <h2 className="text-navy font-extrabold text-3xl md:text-4xl lg:text-5xl leading-[1.15] mb-6">
              كل عملياتك مترابطة في منظومة واحدة.
            </h2>
            <p className="text-navy/60 text-lg leading-relaxed mb-10">
              منظومة تساعدك على إدارة أعمالك وعملياتك اليومية من مكان واحد.
              مناسبة لشركة، مؤسسة، متجر، موزع، مصنع، صيدلية، مقدم خدمات أو أي
              نشاط يحتاج إلى إدارة عملياته.
            </p>

            <div className="grid grid-cols-2 gap-x-6 gap-y-3">
              {features.map((f) => (
                <div
                  key={f}
                  className="flex items-center gap-2 text-navy/70 text-sm font-medium"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-gold shrink-0" />
                  {f}
                </div>
              ))}
            </div>
          </div>

          {/* Real product visual — the image is a complete composition:
              system + POS mobile + reports + the data flow arc */}
          <div
            className="lg:w-[60%] w-full reveal"
            style={{ transitionDelay: "150ms" }}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/business-system-main.png"
              alt="منظومة أنظمة البارون — لوحة إدارة الأعمال مع نقطة البيع والتقارير وخط ترابط المبيعات والمخزون والحسابات والعميل"
              draggable={false}
              className="w-full h-auto object-contain drop-shadow-[0_30px_60px_rgba(1,35,80,0.15)]"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
