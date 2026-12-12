import React from "react";
import { ils } from "@/lib/currency";

export default function HeroPos() {
  return (
    <div className="relative">
      {/* Glow behind */}
      <div className="absolute -inset-6 bg-gold/15 blur-[60px] rounded-full pointer-events-none" />

      <div className="relative flex gap-4">
        {/* POS screen */}
        <div className="flex-1 rounded-2xl border border-white/10 bg-white/[0.05] backdrop-blur-md p-5 lg:p-6 shadow-2xl shadow-navy-dark/40">
          <div className="flex items-center justify-between mb-5">
            <span className="text-white/30 text-[11px] font-medium tracking-[0.15em]">
              AL BARON POS
            </span>
            <span className="flex items-center gap-1.5 text-[10px] font-bold text-gold">
              <span className="w-1.5 h-1.5 rounded-full bg-gold animate-pulse" />
              متصل بالنظام
            </span>
          </div>

          {/* Cart rows */}
          <div className="flex flex-col gap-2.5 mb-5">
            {[
              { name: "صنف #٣٣١", price: ils("٢٤٠") },
              { name: "صنف #١١٧", price: ils("٩٥") },
            ].map((row) => (
              <div
                key={row.name}
                className="flex items-center justify-between rounded-lg bg-white/8 border border-white/8 px-3.5 py-2.5"
              >
                <span className="text-white/80 text-[11px] font-semibold">
                  {row.name}
                </span>
                <span className="text-gold-light text-[11px] font-bold">
                  {row.price}
                </span>
              </div>
            ))}
            <div className="h-9 rounded-lg border border-dashed border-white/15" />
          </div>

          {/* Total */}
          <div className="flex items-center justify-between rounded-xl bg-gold/15 border border-gold/30 px-4 py-3">
            <span className="text-white/70 text-xs font-bold">الإجمالي</span>
            <span className="text-gold font-extrabold text-lg">{ils("٣٣٥")}</span>
          </div>
        </div>

        {/* Scanner badge */}
        <div className="hidden sm:flex flex-col items-center gap-3 self-center shrink-0">
          <div className="w-14 h-14 rounded-2xl bg-white/8 border border-white/10 backdrop-blur flex items-center justify-center">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#b38942" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
              <path d="M3 7V5a2 2 0 0 1 2-2h2" />
              <path d="M17 3h2a2 2 0 0 1 2 2v2" />
              <path d="M21 17v2a2 2 0 0 1-2 2h-2" />
              <path d="M7 21H5a2 2 0 0 1-2-2v-2" />
              <path d="M7 9h.01M10 9h.01M13 9h.01M16 9h.01M7 15h.01M10 15h.01M13 15h.01M16 15h.01" />
            </svg>
          </div>
          <span className="text-white/40 text-[9px] font-medium text-center leading-tight">
            قارئ
            <br />
            باركود
          </span>
        </div>
      </div>

      {/* Receipt chip */}
      <div className="absolute -bottom-6 right-8 rotate-[3deg] rounded-lg bg-ivory px-4 py-2.5 shadow-xl shadow-navy-dark/40">
        <span className="text-[10px] font-bold text-navy/70">
          فاتورة #٧٧٤ طُبعت ✓
        </span>
      </div>
    </div>
  );
}
