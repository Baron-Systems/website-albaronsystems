"use client";

import React from "react";
import BaronNetwork from "../BaronNetwork";
import type { HomeContent } from "@/lib/content/types";
import { E, useDraft } from "@/components/edit/EditContext";

export default function HeroSection({
  content,
}: {
  content: HomeContent["hero"];
}) {
  const c = useDraft(content, "hero");
  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center overflow-hidden bg-ivory"
    >
      {/* Subtle background texture */}
      <div className="absolute inset-0 opacity-[0.03] pointer-events-none">
        <div
          className="w-full h-full"
          style={{
            backgroundImage:
              "radial-gradient(circle at 1px 1px, #012350 1px, transparent 0)",
            backgroundSize: "48px 48px",
          }}
        />
      </div>

      <div className="relative z-10 mx-auto w-full max-w-[1400px] px-6 lg:px-10 pt-24 pb-16">
        <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-6">
          {/* Text Content */}
          <div className="flex-1 text-center lg:text-start">
            <span
              className="inline-block text-gold font-semibold text-sm tracking-[0.15em] mb-6 animate-slide-up"
              style={{ animationDelay: "0ms", animationFillMode: "forwards" }}
            >
              <E path="hero.kicker">{c.kicker}</E>
            </span>

            <h1
              className="text-navy font-extrabold text-4xl md:text-5xl lg:text-[3.5rem] leading-[1.15] mb-8 animate-slide-up"
              style={{ animationDelay: "100ms", animationFillMode: "forwards" }}
            >
              <E path="hero.titleLine1">{c.titleLine1}</E>
              <br />
              <E path="hero.titleLine2">{c.titleLine2}</E>
            </h1>

            <p
              className="text-navy/65 text-lg md:text-xl leading-relaxed max-w-xl mb-10 mx-auto lg:mx-0 animate-slide-up"
              style={{ animationDelay: "200ms", animationFillMode: "forwards" }}
            >
              <E path="hero.lead" multiline>{c.lead}</E>
            </p>

            <div
              className="flex flex-col sm:flex-row items-center gap-4 justify-center lg:justify-start animate-slide-up"
              style={{ animationDelay: "350ms", animationFillMode: "forwards" }}
            >
              <a
                href="#solutions"
                className="inline-flex items-center justify-center h-14 px-9 rounded-full bg-navy text-white font-semibold text-base hover:bg-navy-light transition-colors duration-300 shadow-lg shadow-navy/15"
              >
                <E path="hero.primaryCta">{c.primaryCta}</E>
              </a>
              <a
                href="#contact"
                className="inline-flex items-center justify-center h-14 px-9 rounded-full border-2 border-navy/15 text-navy font-semibold text-base hover:border-gold hover:text-gold transition-colors duration-300"
              >
                <E path="hero.secondaryCta">{c.secondaryCta}</E>
              </a>
            </div>
          </div>

          {/* Visualization */}
          <div
            className="flex-1 w-full max-w-[600px] lg:max-w-[700px] animate-slide-up"
            style={{ animationDelay: "400ms", animationFillMode: "forwards" }}
          >
            <BaronNetwork />
          </div>
        </div>
      </div>

      {/* Bottom fade to next section */}
      <div className="absolute bottom-0 inset-x-0 h-32 bg-gradient-to-t from-ivory to-transparent pointer-events-none" />
    </section>
  );
}
