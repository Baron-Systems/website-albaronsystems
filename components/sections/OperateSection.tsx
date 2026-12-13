"use client";

import React, { useEffect, useRef, useState } from "react";
import OperateFlowViz from "@/components/visuals/OperateFlowViz";
import type { HomeContent } from "@/lib/content/types";
import { E, useDraft } from "@/components/edit/EditContext";

export default function OperateSection({
  content,
}: {
  content: HomeContent["operate"];
}) {
  const c = useDraft(content, "operate");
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
      id="operate"
      className="relative py-28 lg:py-36 bg-ivory overflow-hidden"
    >
      <div className="mx-auto max-w-[1400px] px-6 lg:px-10">
        <div className="flex flex-col lg:flex-row items-start gap-16 lg:gap-20">
          {/* Text Content */}
          <div
            className={`flex-1 transition-all duration-700 ${
              revealed ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
            }`}
          >
            <span className="inline-block text-gold font-bold text-xs tracking-[0.2em] mb-4">
              <E path="operate.kicker">{c.kicker}</E>
            </span>
            <h2 className="text-navy font-extrabold text-3xl md:text-4xl lg:text-5xl leading-[1.15] mb-6">
              <E path="operate.title">{c.title}</E>
            </h2>
            <p className="text-navy/60 text-lg leading-relaxed">
              <E path="operate.text" multiline>{c.text}</E>
            </p>
          </div>

          {/* Chaos → preparation → ready-to-run — one connected scene */}
          <div
            className={`flex-1 w-full transition-all duration-700 delay-200 ${
              revealed ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
            }`}
          >
            <OperateFlowViz className="w-full" />
          </div>
        </div>
      </div>
    </section>
  );
}
