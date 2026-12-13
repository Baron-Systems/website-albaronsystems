"use client";

import React, { useEffect, useRef } from "react";
import Link from "next/link";
import type { HomeContent, SolutionSummary } from "@/lib/content/types";
import { E, useDraft } from "@/components/edit/EditContext";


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
      { threshold: 0.15, rootMargin: "-60px" }
    );
    const items = el.querySelectorAll(".reveal");
    items.forEach((item) => observer.observe(item));
    return () => observer.disconnect();
  }, []);
  return ref;
}

export default function BaronWorldSection({
  content,
  solutions,
}: {
  content: HomeContent["solutions"];
  /** One card per listed solution, in order. */
  solutions: SolutionSummary[];
}) {
  const c = useDraft(content, "solutions");
  const containerRef = useReveal();

  return (
    <section
      id="solutions"
      className="relative py-28 lg:py-36 bg-ivory overflow-hidden"
    >
      {/* Subtle background accent */}
      <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-navy/10 to-transparent" />

      <div ref={containerRef} className="mx-auto max-w-[1400px] px-6 lg:px-10">
        {/* Header */}
        <div className="text-center mb-20 reveal">
          <h2 className="text-navy font-extrabold text-4xl md:text-5xl lg:text-6xl mb-6">
            <E path="solutions.title">{c.title}</E>
          </h2>
          <p className="text-navy/60 text-lg md:text-xl leading-relaxed max-w-3xl mx-auto">
            <E path="solutions.lead" multiline>{c.lead}</E>
          </p>
        </div>

        {/* Chapters Grid — not cards, but editorial chapters */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-10">
          {solutions.map((ch, idx) => (
            <Link
              key={ch.slug}
              href={`/solutions/${encodeURIComponent(ch.slug)}`}
              className="group relative flex flex-col gap-4 py-8 border-t-2 border-navy/8 hover:border-gold transition-colors duration-500 reveal"
              style={{ transitionDelay: `${idx * 80}ms` }}
            >
              <span className="text-gold font-bold text-xs tracking-[0.2em]">
                {ch.num} / <E doc={`solution:${ch.slug}`} path="label">{ch.label}</E>
              </span>
              <h3 className="text-navy font-bold text-xl md:text-2xl group-hover:text-navy-light transition-colors duration-300">
                <E doc={`solution:${ch.slug}`} path="name">{ch.name}</E>
              </h3>
              <p className="text-navy/50 text-sm leading-relaxed"><E doc={`solution:${ch.slug}`} path="summary" multiline>{ch.summary}</E></p>
              <div className="mt-auto flex items-center gap-2 text-navy/40 group-hover:text-gold transition-colors duration-300">
                <span className="text-sm font-medium"><E path="solutions.moreLabel">{c.moreLabel}</E></span>
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 16 16"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="transform rotate-180 group-hover:-translate-x-1 transition-transform duration-300"
                >
                  <path d="M10 14L3 8l7-6" />
                </svg>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
