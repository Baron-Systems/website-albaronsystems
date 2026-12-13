"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import type { ContactContent, HomeContent } from "@/lib/content/types";
import { E, useDraft } from "@/components/edit/EditContext";
import { whatsappHref } from "@/lib/content/links";

export default function CTASection({
  content,
  contact,
}: {
  content: HomeContent["cta"];
  contact: ContactContent;
}) {
  const c = useDraft(content, "cta");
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
      { threshold: 0.3 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="contact"
      className="relative bg-ivory overflow-hidden"
    >
      {/* Decorative A watermark + connectivity hairlines — left edge */}
      <div
        aria-hidden="true"
        className="pointer-events-none select-none absolute inset-y-0 left-0 hidden sm:block"
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/logo-mark.png"
          alt=""
          draggable={false}
          className="absolute -left-24 top-1/2 -translate-y-1/2 w-[420px] lg:w-[480px] h-auto opacity-[0.05]"
        />
        <svg
          className="absolute left-[130px] top-1/2 -translate-y-1/2"
          width="300"
          height="320"
          viewBox="0 0 300 320"
          fill="none"
        >
          <path
            d="M0 160 L160 56 M0 160 L180 160 M0 160 L160 264"
            stroke="#012350"
            strokeWidth="0.7"
            opacity="0.12"
          />
          <circle cx="160" cy="56" r="2.5" fill="#b38942" opacity="0.8" />
          <circle cx="180" cy="160" r="2.5" fill="#b38942" opacity="0.8" />
          <circle cx="160" cy="264" r="2.5" fill="#b38942" opacity="0.8" />
        </svg>
      </div>

      <div className="relative z-10 mx-auto max-w-[1400px] px-6 lg:px-10 py-16 lg:py-20 text-center">
        <h2
          className={`text-navy font-extrabold text-3xl md:text-4xl lg:text-[44px] leading-[1.25] transition-all duration-700 ${
            revealed ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          <E path="cta.title">{c.title}</E>
        </h2>

        <p
          className={`mt-4 text-navy/55 text-base md:text-lg max-w-xl mx-auto leading-relaxed transition-all duration-700 delay-200 ${
            revealed ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
          }`}
        >
          <E path="cta.text" multiline>{c.text}</E>
        </p>

        <div
          className={`mt-9 flex flex-col sm:flex-row items-center justify-center gap-4 transition-all duration-700 delay-350 ${
            revealed ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
          }`}
        >
          <Link
            href={whatsappHref(contact)}
            className="group inline-flex items-center justify-center gap-2.5 h-12 px-8 rounded-full bg-gold text-white font-bold text-[15px] hover:bg-gold-dark transition-colors duration-300"
          >
            <E path="cta.primaryCta">{c.primaryCta}</E>
            <svg
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="transition-transform duration-300 group-hover:-translate-x-1"
            >
              <path d="M19 12H5" />
              <path d="M11 6l-6 6 6 6" />
            </svg>
          </Link>
          <Link
            href="/#solutions"
            className="inline-flex items-center justify-center h-12 px-8 rounded-full border border-navy/25 text-navy font-semibold text-[15px] hover:bg-navy hover:text-white hover:border-navy transition-colors duration-300"
          >
            <E path="cta.secondaryCta">{c.secondaryCta}</E>
          </Link>
        </div>
      </div>
    </section>
  );
}
