"use client";

import React, { useEffect, useRef } from "react";
import Link from "next/link";

import type { SolutionData } from "@/lib/content/types";
import { AddItem, E, ItemTools, SetValue, useDraft } from "@/components/edit/EditContext";

export type {
  FitCase,
  HeroLine,
  OfferingGroup,
  Outcome,
  SolutionData,
} from "@/lib/content/types";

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

export default function SolutionExperience({
  solution,
  heroVisual,
  viz,
}: {
  solution: SolutionData;
  heroVisual: React.ReactNode;
  viz: React.ReactNode;
}) {
  const containerRef = useReveal();
  const s = useDraft(solution, "");

  return (
    <div ref={containerRef} className="bg-ivory">
      {/* ───────────────────── 1. Hero ───────────────────── */}
      <section data-hero-dark="" className="relative bg-navy overflow-hidden">
        {/* Dot grid texture */}
        <div className="absolute inset-0 opacity-[0.04] pointer-events-none">
          <div
            className="w-full h-full"
            style={{
              backgroundImage:
                "radial-gradient(circle at 1px 1px, #f7f6f3 1px, transparent 0)",
              backgroundSize: "44px 44px",
            }}
          />
        </div>
        {/* Soft gold glow */}
        <div className="absolute -top-40 -left-40 w-[500px] h-[500px] rounded-full bg-gold/10 blur-[140px] pointer-events-none" />

        <div className="relative z-10 mx-auto max-w-[1400px] px-6 lg:px-10 pt-36 lg:pt-44 pb-20 lg:pb-28">
          {/* Breadcrumb */}
          <nav
            className="flex items-center gap-2 text-sm mb-10 animate-slide-up"
            style={{ animationDelay: "0ms", animationFillMode: "forwards" }}
            aria-label="مسار التنقل"
          >
            <Link
              href="/#solutions"
              className="text-white/40 hover:text-gold transition-colors duration-200 font-medium"
            >
              حلول البارون
            </Link>
            <span className="text-white/20">/</span>
            <span className="text-white/70 font-medium"><E path="name">{s.name}</E></span>
          </nav>

          <div className="flex flex-col lg:flex-row items-center gap-14 lg:gap-16">
            {/* Text */}
            <div className="flex-1 text-center lg:text-start">
              <span
                className="inline-block text-gold font-bold text-xs tracking-[0.2em] mb-6 animate-slide-up"
                style={{ animationDelay: "50ms", animationFillMode: "forwards" }}
              >
                {s.num} / <E path="label">{s.label}</E>
              </span>

              <h1
                className="text-white font-extrabold text-4xl md:text-5xl lg:text-[3.4rem] leading-[1.2] mb-7 animate-slide-up"
                style={{ animationDelay: "150ms", animationFillMode: "forwards" }}
              >
                {s.heroTitle.map((line, i) => (
                  <React.Fragment key={i}>
                    <span className={line.accent ? "relative text-gold" : "relative"}>
                      <E path={`heroTitle.${i}.text`}>{line.text}</E>
                      <ItemTools path="heroTitle" index={i} count={s.heroTitle.length} min={1} toggle={{ key: "accent", label: "ذهبي" }} />
                    </span>
                    {i < s.heroTitle.length - 1 && <br />}
                  </React.Fragment>
                ))}
              </h1>
              <div className="-mt-4 mb-6">
                <AddItem path="heroTitle" template={{ text: "سطر جديد", accent: false }} label="سطر في العنوان" max={4} tone="dark" />
              </div>

              <p
                className="text-white/60 text-lg md:text-xl leading-relaxed max-w-xl mb-10 mx-auto lg:mx-0 animate-slide-up"
                style={{ animationDelay: "280ms", animationFillMode: "forwards" }}
              >
                <E path="heroLead" multiline>{s.heroLead}</E>
              </p>

              <div
                className="flex flex-col sm:flex-row items-center gap-4 justify-center lg:justify-start animate-slide-up"
                style={{ animationDelay: "400ms", animationFillMode: "forwards" }}
              >
                <Link
                  href="/#contact"
                  className="inline-flex items-center justify-center h-14 px-9 rounded-full bg-gold text-white font-bold text-base hover:bg-gold-light transition-colors duration-300 shadow-lg shadow-gold/25"
                >
                  <E path="cta">{s.cta}</E>
                </Link>
                <a
                  href="#flow"
                  className="inline-flex items-center justify-center h-14 px-9 rounded-full border-2 border-white/20 text-white font-semibold text-base hover:border-gold/60 hover:text-gold transition-colors duration-300"
                >
                  شاهد كيف يعمل
                </a>
              </div>
            </div>

            {/* Hero visual */}
            <div
              className="flex-1 w-full max-w-[620px] animate-slide-up"
              style={{ animationDelay: "450ms", animationFillMode: "forwards" }}
            >
              {heroVisual}
            </div>
          </div>
        </div>

        {/* Bottom fade into ivory */}
        <div className="absolute bottom-0 inset-x-0 h-24 bg-gradient-to-t from-ivory/10 to-transparent pointer-events-none" />
      </section>

      {/* ───────────────────── 2. المشكلة ───────────────────── */}
      <section className="relative py-24 lg:py-32 bg-ivory overflow-hidden">
        <div className="mx-auto max-w-[1400px] px-6 lg:px-10">
          <div className="flex flex-col lg:flex-row items-center gap-14 lg:gap-20">
            <div className="flex-1 reveal">
              <span className="inline-block text-gold font-bold text-xs tracking-[0.2em] mb-4">
                المشكلة
              </span>
              <h2 className="text-navy font-extrabold text-3xl md:text-4xl lg:text-5xl leading-[1.15] mb-6">
                <E path="problemTitle">{s.problemTitle}</E>
              </h2>
              <p className="text-navy/60 text-lg leading-relaxed">
                <E path="problemText" multiline>{s.problemText}</E>
              </p>
            </div>

            {/* Scattered tools visual */}
            <div
              className="flex-1 w-full max-w-[540px] reveal"
              style={{ transitionDelay: "200ms" }}
            >
              <div className="relative rounded-2xl border border-navy/8 bg-white p-7 lg:p-9 shadow-xl shadow-navy/5">
                <div className="flex items-center justify-between mb-7">
                  <span className="text-navy/40 text-xs font-semibold tracking-wider">
                    الوضع الحالي
                  </span>
                  <span className="text-red-400/80 text-xs font-semibold">
                    أدوات منفصلة
                  </span>
                </div>
                <div className="flex flex-wrap gap-3">
                  {s.problemPoints.map((point, i) => (
                    <span
                      key={i}
                      className="relative inline-flex items-center gap-2 rounded-lg border border-dashed border-navy/15 bg-ivory px-4 py-2.5 text-sm font-medium text-navy/60"
                      style={{
                        transform: `rotate(${(i % 3 === 0 ? -1 : 1) * (1 + (i % 2))}deg)`,
                      }}
                    >
                      <span className="w-1.5 h-1.5 rounded-full bg-navy/25" />
                      <E path={`problemPoints.${i}`}>{point}</E>
                      <ItemTools path="problemPoints" index={i} count={s.problemPoints.length} />
                    </span>
                  ))}
                  <AddItem path="problemPoints" template="نقطة جديدة" />
                </div>
                <div className="mt-7 pt-5 border-t border-navy/5 flex items-center gap-3">
                  <span className="flex items-center justify-center w-7 h-7 rounded-full bg-gold/15 text-gold shrink-0">
                    <svg width="13" height="13" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M13 3L8 11l-2.5-2.5" />
                      <path d="M10.5 13.5 8 11" opacity="0" />
                    </svg>
                  </span>
                  <p className="text-navy/55 text-sm leading-relaxed">
                    نجمعها في منظومة واحدة مترابطة — بدل أن يعمل كل قسم وحده.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ───────────────────── 3. ماذا نقدم ───────────────────── */}
      <section className="relative py-24 lg:py-32 bg-white overflow-hidden">
        <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-navy/10 to-transparent" />
        <div className="mx-auto max-w-[1400px] px-6 lg:px-10">
          <div className="max-w-3xl mb-16 reveal">
            <span className="inline-block text-gold font-bold text-xs tracking-[0.2em] mb-4">
              ماذا نقدم ضمن هذا الحل
            </span>
            <h2 className="text-navy font-extrabold text-3xl md:text-4xl lg:text-5xl leading-[1.15]">
              تغطية كاملة لسير العمل — ليست مزايا مبعثرة.
            </h2>
          </div>

          {/* Editorial grouped rows — not cards */}
          <div className="border-t-2 border-navy/8">
            {s.offeringGroups.map((group, gi) => (
              <div
                key={gi}
                className="relative group grid grid-cols-1 md:grid-cols-[200px_1fr] lg:grid-cols-[260px_1fr] gap-3 md:gap-8 py-8 border-b border-navy/8 reveal"
                style={{ transitionDelay: `${gi * 90}ms` }}
              >
                <ItemTools path="offeringGroups" index={gi} count={s.offeringGroups.length} min={1} />
                <div className="flex items-baseline gap-3">
                  <span className="text-gold font-bold text-xs tracking-[0.15em]">
                    {String(gi + 1).padStart(2, "0")}
                  </span>
                  <h3 className="text-navy font-bold text-lg group-hover:text-gold transition-colors duration-300">
                    <E path={`offeringGroups.${gi}.title`}>{group.title}</E>
                  </h3>
                </div>
                <div className="flex flex-wrap items-center gap-x-6 gap-y-2.5">
                  {group.items.map((item, ii) => (
                    <span
                      key={ii}
                      className="relative flex items-center gap-2 text-navy/65 text-[15px] font-medium"
                    >
                      <span className="w-1.5 h-1.5 rounded-full bg-gold/70 shrink-0" />
                      <E path={`offeringGroups.${gi}.items.${ii}`}>{item}</E>
                      <ItemTools path={`offeringGroups.${gi}.items`} index={ii} count={group.items.length} />
                    </span>
                  ))}
                  <AddItem path={`offeringGroups.${gi}.items`} template="عنصر جديد" />
                </div>
              </div>
            ))}
          </div>
          <div className="mt-6">
            <AddItem path="offeringGroups" template={{ title: "مجموعة جديدة", items: ["عنصر"] }} label="إضافة مجموعة" max={8} />
          </div>
        </div>
      </section>

      {/* ───── Optional pull-quote ───── */}
      {!(s.quote && s.quote.length >= 2) && (
        <div className="flex justify-center bg-ivory empty:hidden">
          <SetValue path="quote" value={["سطر الاقتباس الأول", "والسطر الذهبي الثاني."]} label="+ إضافة اقتباس بارز" />
        </div>
      )}
      {s.quote && s.quote.length >= 2 && (
        <section className="relative py-20 lg:py-24 bg-ivory overflow-hidden">
          <div className="mx-auto max-w-[1400px] px-6 lg:px-10 text-center">
            <span
              className="block text-gold/25 font-extrabold text-7xl leading-none mb-2 select-none reveal"
              aria-hidden="true"
            >
              ”
            </span>
            <p className="text-navy font-extrabold text-3xl md:text-4xl lg:text-5xl leading-[1.25] reveal">
              <E path="quote.0">{s.quote[0]}</E>
            </p>
            <p
              className="text-gold font-extrabold text-3xl md:text-4xl lg:text-5xl leading-[1.25] mt-2 reveal"
              style={{ transitionDelay: "120ms" }}
            >
              <E path="quote.1">{s.quote[1]}</E>
            </p>
            <div className="mt-6">
              <SetValue path="quote" value={[]} label="✕ إزالة الاقتباس" />
            </div>
          </div>
        </section>
      )}

      {/* ───────────────────── 4. القيمة والنتيجة ───────────────────── */}
      <section className="relative py-24 lg:py-32 bg-navy overflow-hidden">
        <div className="absolute inset-0 opacity-[0.03] pointer-events-none">
          <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <pattern id="solGrid" width="60" height="60" patternUnits="userSpaceOnUse">
                <circle cx="30" cy="30" r="1" fill="#f7f6f3" />
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#solGrid)" />
          </svg>
        </div>

        <div className="relative z-10 mx-auto max-w-[1400px] px-6 lg:px-10">
          <div className="max-w-3xl mb-16 reveal">
            <span className="inline-block text-gold font-bold text-xs tracking-[0.2em] mb-4">
              القيمة والنتيجة
            </span>
            <h2 className="text-white font-extrabold text-3xl md:text-4xl lg:text-5xl leading-[1.15]">
              ما الذي يتغير في عملك؟
            </h2>
          </div>

          <div className="border-t border-white/10">
            {s.outcomes.map((outcome, i) => (
              <div
                key={i}
                className="relative grid grid-cols-1 md:grid-cols-[64px_1fr_1.2fr] items-baseline gap-2 md:gap-8 py-8 border-b border-white/10 reveal"
                style={{ transitionDelay: `${i * 100}ms` }}
              >
                <ItemTools path="outcomes" index={i} count={s.outcomes.length} min={1} />
                <span className="text-gold/60 font-bold text-sm tracking-widest">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className="text-white font-extrabold text-2xl md:text-3xl">
                  <E path={`outcomes.${i}.title`}>{outcome.title}</E>
                </h3>
                <p className="text-white/55 text-base leading-relaxed">
                  <E path={`outcomes.${i}.desc`} multiline>{outcome.desc}</E>
                </p>
              </div>
            ))}
          </div>
          <div className="mt-6">
            <AddItem path="outcomes" template={{ title: "نتيجة جديدة", desc: "وصف النتيجة." }} label="إضافة نتيجة" max={8} tone="dark" />
          </div>
        </div>
      </section>

      {/* ───────────────────── 5. Flow / Visualization ───────────────────── */}
      <section
        id="flow"
        className="relative py-24 lg:py-32 bg-ivory overflow-hidden scroll-mt-24"
      >
        <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-navy/10 to-transparent" />
        <div className="mx-auto max-w-[1400px] px-6 lg:px-10">
          <div className="text-center max-w-3xl mx-auto mb-16 reveal">
            <span className="inline-block text-gold font-bold text-xs tracking-[0.2em] mb-4">
              <E path="flowKicker">{s.flowKicker}</E>
            </span>
            <h2 className="text-navy font-extrabold text-3xl md:text-4xl lg:text-5xl leading-[1.15] mb-6">
              <E path="flowTitle">{s.flowTitle}</E>
            </h2>
            <p className="text-navy/60 text-lg leading-relaxed"><E path="flowText" multiline>{s.flowText}</E></p>
          </div>

          <div className="reveal" style={{ transitionDelay: "150ms" }}>
            {viz}
          </div>
        </div>
      </section>

      {/* ───────────────────── 6. هل هذا الحل مناسب لعملك؟ ───────────────────── */}
      <section className="relative py-24 lg:py-32 bg-white overflow-hidden">
        <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-navy/10 to-transparent" />
        <div className="mx-auto max-w-[1400px] px-6 lg:px-10">
          <div className="max-w-3xl mb-14 reveal">
            <h2 className="text-navy font-extrabold text-3xl md:text-4xl lg:text-5xl leading-[1.15] mb-5">
              هل هذا الحل مناسب لعملك؟
            </h2>
            <p className="text-navy/60 text-lg leading-relaxed">
              إذا كان أيٌّ من هذه المواقف يصف واقعك اليوم، فهذا الحل مصمم لك.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-x-10 gap-y-10">
            {s.fitCases.map((fit, i) => (
              <div
                key={i}
                className="relative pt-8 border-t-2 border-navy/10 reveal"
                style={{ transitionDelay: `${i * 120}ms` }}
              >
                <span className="absolute -top-[2px] right-0 w-14 h-[2px] bg-gold" />
                <ItemTools path="fitCases" index={i} count={s.fitCases.length} min={1} />
                <span className="text-gold font-bold text-xs tracking-[0.2em] block mb-4">
                  حالة {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className="text-navy font-bold text-xl leading-snug mb-3">
                  <E path={`fitCases.${i}.title`}>{fit.title}</E>
                </h3>
                <p className="text-navy/55 text-[15px] leading-relaxed">
                  <E path={`fitCases.${i}.desc`} multiline>{fit.desc}</E>
                </p>
              </div>
            ))}
          </div>
          <div className="mt-6">
            <AddItem path="fitCases" template={{ title: "حالة جديدة", desc: "وصف الحالة." }} label="إضافة حالة" max={8} />
          </div>
        </div>
      </section>

      {/* ───────────────────── 7. CTA نهائي ───────────────────── */}
      <section className="relative py-28 lg:py-40 bg-navy overflow-hidden">
        <div className="absolute inset-0 opacity-[0.03] pointer-events-none">
          <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <pattern id="ctaGrid" width="60" height="60" patternUnits="userSpaceOnUse">
                <circle cx="30" cy="30" r="1" fill="#f7f6f3" />
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#ctaGrid)" />
          </svg>
        </div>
        <div className="absolute -bottom-48 left-1/2 -translate-x-1/2 w-[700px] h-[400px] rounded-full bg-gold/10 blur-[140px] pointer-events-none" />

        <div className="relative z-10 mx-auto max-w-[1400px] px-6 lg:px-10 text-center">
          <h2 className="text-white font-extrabold text-4xl md:text-5xl lg:text-6xl leading-[1.1] mb-7 reveal">
            ابدأ من احتياجك
          </h2>
          <p
            className="text-gold font-bold text-xl md:text-2xl mb-12 reveal"
            style={{ transitionDelay: "150ms" }}
          >
            <E path="closingText" multiline>{s.closingText}</E>
          </p>
          <div
            className="flex flex-col sm:flex-row items-center justify-center gap-4 reveal"
            style={{ transitionDelay: "300ms" }}
          >
            <Link
              href="/#contact"
              className="inline-flex items-center justify-center h-14 px-10 rounded-full bg-gold text-white font-bold text-base hover:bg-gold-light transition-colors duration-300 shadow-lg shadow-gold/20"
            >
              <E path="cta">{s.cta}</E>
            </Link>
            <Link
              href="/#solutions"
              className="inline-flex items-center justify-center h-14 px-10 rounded-full border-2 border-white/20 text-white font-semibold text-base hover:border-white/40 hover:bg-white/5 transition-all duration-300"
            >
              استكشف حلولًا أخرى
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
