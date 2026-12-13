"use client";

import React, { useEffect, useRef, useState } from "react";
import type { HomeContent } from "@/lib/content/types";
import { AddItem, E, EImage, ItemTools, useDraft } from "@/components/edit/EditContext";
import { defaultHome } from "@/lib/content/defaults/home";

const flowSteps = [
  "العميل",
  "الموقع / المنصة",
  "الطلب",
  "النظام الداخلي",
  "المخزون / المبيعات / المتابعة",
];

export default function ConnectSection({
  content,
}: {
  content: HomeContent["connect"];
}) {
  const c = useDraft(content, "connect");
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
              <E path="connect.kicker">{c.kicker}</E>
            </span>
            <h2 className="text-navy font-extrabold text-3xl md:text-4xl lg:text-5xl leading-[1.15] mb-6">
              <E path="connect.title">{c.title}</E>
            </h2>
            <p className="text-navy/60 text-lg leading-relaxed mb-6">
              <E path="connect.text" multiline>{c.text}</E>
            </p>
            <ul className="flex flex-col gap-3 mb-8">
              {c.items.map((item, i) => (
                <li
                  key={i}
                  className="relative flex items-center gap-3 text-navy/70 text-sm font-medium"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-gold shrink-0" />
                  <E path={`connect.items.${i}`}>{item}</E>
                  <ItemTools path="connect.items" index={i} count={c.items.length} />
                </li>
              ))}
              <li><AddItem path="connect.items" template="نقطة جديدة" /></li>
            </ul>
            <p className="text-navy font-semibold text-lg leading-relaxed border-r-4 border-gold pr-4">
              <E path="connect.highlight" multiline>{c.highlight}</E>
            </p>
          </div>

          {/* Real platforms showcase — single ready-made composition */}
          <div
            className={`lg:w-[60%] w-full transition-all duration-700 delay-150 ${
              revealed ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
            }`}
          >
            <EImage
              path="connect.image"
              image={c.image}
              original={defaultHome.connect.image.src}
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
