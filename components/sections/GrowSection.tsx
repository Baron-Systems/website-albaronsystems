"use client";

import React, { useEffect, useRef, useState } from "react";
import GrowJourneyViz from "@/components/visuals/GrowJourneyViz";
import type { HomeContent } from "@/lib/content/types";
import { AddItem, E, ItemTools, useDraft } from "@/components/edit/EditContext";

export default function GrowSection({
  content,
}: {
  content: HomeContent["grow"];
}) {
  const c = useDraft(content, "grow");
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
      id="grow"
      className="relative py-24 lg:py-32 bg-ivory overflow-hidden"
    >
      <div className="mx-auto max-w-[1400px] px-6 lg:px-10">
        <div className="flex flex-col lg:flex-row items-start gap-14 lg:gap-16">
          {/* Text Content */}
          <div
            className={`lg:w-[36%] transition-all duration-700 ${
              revealed ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
            }`}
          >
            <span className="inline-block text-gold font-bold text-xs tracking-[0.2em] mb-4">
              <E path="grow.kicker">{c.kicker}</E>
            </span>
            <h2 className="text-navy font-extrabold text-3xl md:text-4xl lg:text-5xl leading-[1.15] mb-6">
              <E path="grow.titleLine1">{c.titleLine1}</E>
              <br />
              <E path="grow.titleLine2">{c.titleLine2}</E>
            </h2>
            <p className="text-navy/60 text-lg leading-relaxed mb-8">
              <E path="grow.text" multiline>{c.text}</E>
            </p>
            <ul className="flex flex-col gap-3">
              {c.items.map((item, i) => (
                <li
                  key={i}
                  className="relative flex items-center gap-3 text-navy/70 text-sm font-medium"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-gold shrink-0" />
                  <E path={`grow.items.${i}`}>{item}</E>
                  <ItemTools path="grow.items" index={i} count={c.items.length} />
                </li>
              ))}
              <li><AddItem path="grow.items" template="نقطة جديدة" /></li>
            </ul>
          </div>

          {/* Campaign journey — content → customer → sale, one connected scene */}
          <div
            className={`lg:w-[64%] w-full transition-all duration-700 delay-150 ${
              revealed ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
            }`}
          >
            <GrowJourneyViz className="w-full" />
          </div>
        </div>
      </div>
    </section>
  );
}
