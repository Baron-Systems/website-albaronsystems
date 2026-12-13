"use client";

import React, { useEffect, useRef, useState } from "react";
import type { HomeContent } from "@/lib/content/types";
import { AddItem, E, ItemTools, useDraft } from "@/components/edit/EditContext";

export default function HowWeWorkSection({
  content,
}: {
  content: HomeContent["howWeWork"];
}) {
  const c = useDraft(content, "howWeWork");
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
            <E path="howWeWork.title">{c.title}</E>
          </h2>
          <p className="text-navy/60 text-lg md:text-xl">
            <E path="howWeWork.lead" multiline>{c.lead}</E>
          </p>
        </div>

        {/* 4 compact stages */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-10">
          {c.steps.map((step, i) => (
            <div
              key={i}
              className={`relative flex flex-col gap-4 pt-6 border-t-2 border-navy/8 transition-all duration-700 ${
                revealed ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
              }`}
              style={{ transitionDelay: `${i * 120}ms` }}
            >
              <ItemTools path="howWeWork.steps" index={i} count={c.steps.length} min={1} />
              <span className="text-gold font-bold text-3xl md:text-4xl tracking-wider">
                <E path={`howWeWork.steps.${i}.num`}>{step.num}</E>
              </span>
              <h3 className="text-navy font-bold text-xl md:text-2xl">
                <E path={`howWeWork.steps.${i}.title`}>{step.title}</E>
              </h3>
              <p className="text-navy/60 text-sm leading-relaxed">
                <E path={`howWeWork.steps.${i}.desc`} multiline>{step.desc}</E>
              </p>
            </div>
          ))}
        </div>
        <div className="mt-6">
          <AddItem path="howWeWork.steps" template={{ num: "0" + (c.steps.length + 1), title: "مرحلة جديدة", desc: "وصف المرحلة." }} label="إضافة مرحلة" max={8} />
        </div>
      </div>
    </section>
  );
}
