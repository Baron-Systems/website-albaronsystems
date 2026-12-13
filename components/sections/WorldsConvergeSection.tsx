"use client";

import React, { useEffect, useRef, useState } from "react";
import type { HomeContent } from "@/lib/content/types";
import { E, useDraft } from "@/components/edit/EditContext";

/* Compact transition strip — the "one system" idea is already covered
   by the Hero and the Manage section, so this stays a single line. */
export default function WorldsConvergeSection({
  content,
}: {
  content: HomeContent["converge"];
}) {
  const c = useDraft(content, "converge");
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
      className="relative py-14 lg:py-20 bg-navy overflow-hidden"
    >
      {/* Subtle pattern */}
      <div className="absolute inset-0 opacity-[0.04]">
        <div
          className="w-full h-full"
          style={{
            backgroundImage:
              "radial-gradient(circle at 1px 1px, #f7f6f3 1px, transparent 0)",
            backgroundSize: "40px 40px",
          }}
        />
      </div>

      <div className="relative z-10 mx-auto max-w-[1400px] px-6 lg:px-10 text-center">
        <p
          className={`text-white font-extrabold text-2xl md:text-3xl lg:text-4xl leading-[1.3] transition-all duration-700 ${
            revealed ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
          }`}
        >
          <E path="converge.text" multiline>{c.text}</E>{" "}
          <span className="text-gold"><E path="converge.accent">{c.accent}</E></span>
        </p>
      </div>
    </section>
  );
}
