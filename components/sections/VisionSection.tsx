"use client";

import React, { useEffect, useRef, useState } from "react";
import type { HomeContent } from "@/lib/content/types";
import { E, useDraft } from "@/components/edit/EditContext";

export default function VisionSection({
  content,
}: {
  content: HomeContent["vision"];
}) {
  const c = useDraft(content, "vision");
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
      { threshold: 0.2, rootMargin: "-80px" }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="about"
      className="relative py-24 lg:py-32 bg-white overflow-hidden"
    >
      <div className="mx-auto max-w-[1400px] px-6 lg:px-10">
        <div className="max-w-4xl">
          <span
            className={`inline-block text-gold font-bold text-xs tracking-[0.2em] mb-6 transition-all duration-700 ${
              revealed ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
            }`}
          >
            <E path="vision.kicker">{c.kicker}</E>
          </span>

          <h2
            className={`text-navy font-extrabold text-4xl md:text-5xl lg:text-6xl leading-[1.15] mb-8 transition-all duration-700 delay-150 ${
              revealed ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
            }`}
          >
            <E path="vision.title">{c.title}</E>
          </h2>

          <p
            className={`text-navy/60 text-lg md:text-xl leading-relaxed max-w-2xl transition-all duration-700 delay-300 ${
              revealed ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
            }`}
          >
            <E path="vision.text" multiline>{c.text}</E>
          </p>
        </div>
      </div>
    </section>
  );
}
