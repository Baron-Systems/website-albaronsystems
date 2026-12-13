"use client";

import React from "react";
import Link from "next/link";
import type { SolutionSummary } from "@/lib/content/types";

export default function SolutionsMegaMenu({ solutions }: { solutions: SolutionSummary[] }) {
  return (
    <div className="w-[720px] max-w-[92vw] bg-white/95 backdrop-blur-xl rounded-2xl shadow-2xl shadow-navy/8 border border-navy/5 p-6 overflow-hidden">
      <div className="grid grid-cols-2 gap-3">
        {solutions.map((sol) => (
          <Link
            key={sol.slug}
            href={`/solutions/${encodeURIComponent(sol.slug)}`}
            className="group flex gap-4 p-4 rounded-xl hover:bg-ivory transition-colors duration-200"
          >
            <span className="text-gold font-bold text-sm tracking-wider shrink-0 mt-0.5">
              {sol.num}
            </span>
            <div>
              <h4 className="text-navy font-semibold text-sm mb-1 group-hover:text-gold transition-colors duration-200">
                {sol.name}
              </h4>
              <p className="text-navy/50 text-xs leading-relaxed">
                {sol.menuText}
              </p>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
