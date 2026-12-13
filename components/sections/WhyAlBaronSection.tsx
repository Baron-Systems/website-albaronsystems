"use client";

import React, { useEffect, useRef, useState } from "react";
import type { HomeContent } from "@/lib/content/types";
import { AddItem, E, ItemTools, useDraft } from "@/components/edit/EditContext";

export default function WhyAlBaronSection({
  content,
}: {
  content: HomeContent["why"];
}) {
  const c = useDraft(content, "why");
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
            <E path="why.titleLine1">{c.titleLine1}</E>
            <br />
            <span className="text-gold"><E path="why.titleAccent">{c.titleAccent}</E></span>
          </h2>
        </div>

        {/* Reasons — large editorial layout, not small cards */}
        <div className="flex flex-col gap-12 lg:gap-16">
          {c.reasons.map((r, i) => (
            <div
              key={i}
              className={`relative flex flex-col md:flex-row gap-6 md:gap-10 items-start transition-all duration-700 ${
                revealed
                  ? "opacity-100 translate-y-0"
                  : "opacity-0 translate-y-10"
              }`}
              style={{ transitionDelay: `${i * 100}ms` }}
            >
              <ItemTools path="why.reasons" index={i} count={c.reasons.length} min={1} />
              <span className="text-gold font-bold text-3xl md:text-4xl tracking-wider shrink-0 w-16">
                <E path={`why.reasons.${i}.num`}>{r.num}</E>
              </span>
              <div className="flex-1 border-t-2 border-navy/8 pt-6">
                <h3 className="text-navy font-bold text-xl md:text-2xl mb-3">
                  <E path={`why.reasons.${i}.title`}>{r.title}</E>
                </h3>
                <p className="text-navy/60 text-base leading-relaxed max-w-2xl">
                  <E path={`why.reasons.${i}.desc`} multiline>{r.desc}</E>
                </p>
              </div>
            </div>
          ))}
          <AddItem path="why.reasons" template={{ num: "0" + (c.reasons.length + 1), title: "سبب جديد", desc: "وصف السبب." }} label="إضافة سبب" max={8} />
        </div>
      </div>
    </section>
  );
}
