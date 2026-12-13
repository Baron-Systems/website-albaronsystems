"use client";

import React, { useEffect, useRef, useState } from "react";
import type { HomeContent } from "@/lib/content/types";
import { E, EImage, useDraft } from "@/components/edit/EditContext";
import { defaultHome } from "@/lib/content/defaults/home";

const chaosItems = [
  { label: "Excel", rotate: "-3deg", x: "8%", y: "12%" },
  { label: "ملفات", rotate: "2deg", x: "46%", y: "6%" },
  { label: "رسائل", rotate: "-1.5deg", x: "74%", y: "18%" },
  { label: "خطوات يدوية", rotate: "2.5deg", x: "16%", y: "58%" },
  { label: "بيانات منفصلة", rotate: "-2deg", x: "52%", y: "66%" },
  { label: "نسخ متضاربة", rotate: "1.5deg", x: "80%", y: "52%" },
];

const workflowSteps = ["طلب", "معالجة", "تأكيد", "تنفيذ", "إغلاق"];

const systemModules = [
  "العمليات",
  "المهام",
  "التقارير",
  "العملاء",
  "المخزون",
  "الحسابات",
];

const stageCaptions = [
  "قبل — أدوات منفصلة",
  "Workflow مرتب",
  "واجهة النظام",
  "حل متكامل",
];

export default function BuildSection({
  content,
}: {
  content: HomeContent["build"];
}) {
  const c = useDraft(content, "build");
  const [revealed, setRevealed] = useState(false);
  const [stage, setStage] = useState(0);
  const sectionRef = useRef<HTMLElement>(null);
  const stageWrapRef = useRef<HTMLDivElement>(null);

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
      { threshold: 0.25, rootMargin: "-60px" }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  // Scroll-driven transformation: chaos → workflow → system → integrated.
  // The stage index follows how far the stage card has travelled through
  // the viewport — the real screenshots reveal once it completes.
  useEffect(() => {
    const el = stageWrapRef.current;
    if (!el) return;
    let raf = 0;
    const update = () => {
      const r = el.getBoundingClientRect();
      const vh = window.innerHeight;
      const p = Math.min(1, Math.max(0, (vh * 0.85 - r.top) / (vh * 0.6)));
      setStage(Math.min(3, Math.floor(p * 4)));
    };
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      id="build"
      className="relative py-24 lg:py-32 bg-ivory overflow-hidden"
    >
      <div className="mx-auto max-w-[1400px] px-6 lg:px-10">
        {/* Header — editorial two-column, not text+card */}
        <div
          className={`flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-14 transition-all duration-700 ${
            revealed ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
          }`}
        >
          <div className="max-w-xl">
            <span className="inline-block text-gold font-bold text-xs tracking-[0.2em] mb-4">
              <E path="build.kicker">{c.kicker}</E>
            </span>
            <h2 className="text-navy font-extrabold text-3xl md:text-4xl lg:text-5xl leading-[1.15]">
              <E path="build.title">{c.title}</E>
            </h2>
          </div>
          <div className="max-w-md">
            <p className="text-navy/65 text-xl leading-relaxed mb-5">
              <E path="build.text" multiline>{c.text}</E>
            </p>
            <p className="text-navy font-bold text-xl border-r-4 border-gold pr-4">
              <E path="build.highlight" multiline>{c.highlight}</E>
            </p>
          </div>
        </div>

        {/* Transformation stage */}
        <div
          ref={stageWrapRef}
          className={`relative rounded-2xl bg-white border border-navy/5 shadow-xl shadow-navy/5 overflow-hidden min-h-[270px] lg:min-h-[320px] transition-all duration-700 delay-150 ${
            revealed ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
          }`}
        >
          {/* Stage caption + progress dots */}
          <div className="absolute top-5 inset-x-6 flex items-center justify-between z-20">
            <span className="text-navy/40 text-xs font-semibold tracking-wide">
              {stageCaptions[stage]}
            </span>
            <div className="flex items-center gap-1.5" dir="ltr">
              {stageCaptions.map((c, i) => (
                <span
                  key={c}
                  className={`h-1.5 rounded-full transition-all duration-500 ${
                    i <= stage ? "w-5 bg-gold" : "w-1.5 bg-navy/15"
                  }`}
                />
              ))}
            </div>
          </div>

          {/* Stage 0 — chaos */}
          <div
            className={`absolute inset-0 transition-all duration-700 ${
              stage === 0
                ? "opacity-100 scale-100"
                : "opacity-0 scale-95 pointer-events-none"
            }`}
          >
            {chaosItems.map((item) => (
              <span
                key={item.label}
                className="absolute px-4 py-2 rounded-lg bg-red-50 text-red-700 text-sm font-medium border border-red-100"
                style={{
                  left: item.x,
                  top: item.y,
                  transform: `rotate(${item.rotate})`,
                }}
              >
                {item.label}
              </span>
            ))}
          </div>

          {/* Stage 1 — ordered workflow */}
          <div
            className={`absolute inset-0 flex items-center justify-center px-6 transition-all duration-700 ${
              stage === 1
                ? "opacity-100 scale-100"
                : "opacity-0 scale-105 pointer-events-none"
            }`}
          >
            <div className="flex flex-col sm:flex-row items-center gap-3 sm:gap-0">
              {workflowSteps.map((step, i) => (
                <React.Fragment key={step}>
                  <div className="flex items-center gap-3 px-6 py-4 rounded-xl bg-gold/10 border border-gold/25">
                    <span className="w-7 h-7 rounded-full bg-gold text-white text-sm font-bold flex items-center justify-center shrink-0">
                      {i + 1}
                    </span>
                    <span className="text-navy font-semibold text-base whitespace-nowrap">
                      {step}
                    </span>
                  </div>
                  {i < workflowSteps.length - 1 && (
                    <span className="hidden sm:block w-8 h-px bg-gold/40" />
                  )}
                </React.Fragment>
              ))}
            </div>
          </div>

          {/* Stage 2+3 — system interface (+ integration extras) */}
          <div
            className={`absolute inset-0 p-6 lg:p-10 pt-14 flex flex-col justify-center transition-all duration-700 ${
              stage >= 2
                ? "opacity-100 translate-y-0"
                : "opacity-0 translate-y-6 pointer-events-none"
            }`}
          >
            <div className="w-full max-w-2xl mx-auto">
              {/* Mini system chrome */}
              <div className="flex items-center gap-2 mb-4">
                <div className="w-2 h-2 rounded-full bg-green-400" />
                <span className="text-navy/30 text-xs font-medium">
                  واجهة النظام
                </span>
              </div>
              <div className="grid grid-cols-3 sm:grid-cols-6 gap-3">
                {systemModules.map((mod, i) => (
                  <div
                    key={mod}
                    className={`p-3 rounded-xl border text-center transition-all duration-500 ${
                      stage >= 3
                        ? "bg-navy border-navy text-white shadow-md"
                        : "bg-navy/5 border-navy/5 text-navy/70"
                    }`}
                    style={{ transitionDelay: `${i * 90}ms` }}
                  >
                    <span className="text-xs font-semibold">{mod}</span>
                  </div>
                ))}
              </div>
              <div className="mt-4 h-2 rounded-full bg-gray-100 overflow-hidden">
                <div
                  className="h-full bg-gold rounded-full transition-all duration-1000"
                  style={{ width: stage >= 3 ? "100%" : "55%" }}
                />
              </div>

              {/* Stage 3 extras — integrated solution */}
              <div
                className={`mt-6 flex flex-wrap items-center justify-center gap-3 transition-all duration-700 ${
                  stage >= 3 ? "opacity-100 translate-y-0" : "opacity-0 translate-y-3"
                }`}
              >
                <span className="px-4 py-2 rounded-full bg-navy text-white text-xs font-bold">
                  متصل بالمنظومة
                </span>
                <span className="px-4 py-2 rounded-full bg-ivory border border-navy/10 text-navy/60 text-xs font-semibold">
                  المخزون
                </span>
                <span className="px-4 py-2 rounded-full bg-ivory border border-navy/10 text-navy/60 text-xs font-semibold">
                  الحسابات
                </span>
                <span className="px-4 py-2 rounded-full bg-ivory border border-navy/10 text-navy/60 text-xs font-semibold">
                  العملاء
                </span>
                <span className="px-4 py-2 rounded-full bg-gold/15 border border-gold/30 text-gold text-xs font-bold">
                  حل متكامل
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Real project example — reveals once the transformation completes */}
        <div
          className={`mt-16 transition-all duration-700 delay-300 ${
            stage >= 3 ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
          }`}
        >
          <p className="flex items-center gap-3 text-navy font-extrabold text-sm tracking-wide mb-6">
            <span className="w-8 h-0.5 bg-gold rounded-full" />
            مثال من حل مخصص
          </p>

          <div className="relative">
            {/* Client-facing website — main, background layer */}
            <div className="relative w-full sm:w-[62%] rounded-2xl overflow-hidden border border-navy/8 shadow-xl shadow-navy/8">
              <EImage
                path="build.webImage"
                image={c.webImage}
                original={defaultHome.build.webImage.src}
                className="w-full aspect-[16/11] object-cover object-top"
              />
              <span className="absolute top-3 right-3 px-3 py-1 rounded-full bg-white/90 backdrop-blur-sm border border-navy/10 text-navy text-[11px] font-bold shadow-sm">
                واجهة العميل
              </span>
            </div>

            {/* Internal dashboard — front layer, partial overlap */}
            <div className="relative sm:absolute sm:left-[3%] sm:bottom-[6%] w-[86%] sm:w-[50%] mx-auto sm:mx-0 -mt-10 sm:mt-0">
              {/* Gold connector — links the two layers of the same solution */}
              <div
                aria-hidden="true"
                className="absolute -top-9 right-10 flex flex-col items-center pointer-events-none z-10"
              >
                <span className="w-2 h-2 rounded-full bg-gold ring-4 ring-gold/20" />
                <span className="w-px h-8 bg-gold/50" />
              </div>

              <div className="rounded-2xl overflow-hidden border border-navy/15 shadow-2xl shadow-navy/25 bg-white">
                <EImage
                  path="build.dashboardImage"
                  image={c.dashboardImage}
                  original={defaultHome.build.dashboardImage.src}
                  className="w-full aspect-[16/10] object-cover object-top"
                />
                <span className="absolute top-3 right-3 px-3 py-1 rounded-full bg-white/90 backdrop-blur-sm border border-navy/10 text-navy text-[11px] font-bold shadow-sm">
                  لوحة الإدارة
                </span>
              </div>
            </div>
          </div>

          <p className="mt-8 text-navy font-bold text-base md:text-lg text-center sm:text-start">
            واجهة للعميل. لوحة إدارة للفريق.{" "}
            <span className="text-gold">حل واحد مترابط.</span>
          </p>
        </div>
      </div>
    </section>
  );
}
