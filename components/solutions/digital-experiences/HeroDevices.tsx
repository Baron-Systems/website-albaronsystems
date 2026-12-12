import React from "react";

export default function HeroDevices() {
  return (
    <div className="relative">
      {/* Glow behind */}
      <div className="absolute -inset-6 bg-gold/15 blur-[60px] rounded-full pointer-events-none" />

      {/* Desktop browser window */}
      <div className="relative rounded-2xl border border-white/10 bg-white/[0.05] backdrop-blur-md p-5 lg:p-6 shadow-2xl shadow-navy-dark/40">
        {/* Browser bar */}
        <div className="flex items-center gap-2 mb-5">
          <div className="w-2.5 h-2.5 rounded-full bg-white/15" />
          <div className="w-2.5 h-2.5 rounded-full bg-white/15" />
          <div className="w-2.5 h-2.5 rounded-full bg-white/15" />
          <div className="flex-1 mx-3 h-6 rounded-md bg-white/8 flex items-center px-3">
            <span className="text-white/30 text-[9px] font-medium tracking-wide">
              your-business.com
            </span>
          </div>
        </div>

        {/* Page skeleton */}
        <div className="flex gap-5">
          <div className="flex-1">
            <div className="h-3.5 w-2/3 rounded bg-white/20 mb-3" />
            <div className="h-2 w-full rounded bg-white/10 mb-2" />
            <div className="h-2 w-5/6 rounded bg-white/10 mb-2" />
            <div className="h-2 w-4/6 rounded bg-white/10 mb-5" />
            <div className="flex gap-2.5">
              <span className="h-8 px-5 rounded-full bg-gold text-white text-[11px] font-bold inline-flex items-center">
                اطلب الآن
              </span>
              <span className="h-8 px-5 rounded-full border border-white/20 text-white/60 text-[11px] font-semibold inline-flex items-center">
                الخدمات
              </span>
            </div>
          </div>
          <div className="w-24 lg:w-28 shrink-0 rounded-xl bg-white/8 border border-white/10 hidden sm:flex items-center justify-center">
            <svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="#b38942" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" opacity="0.8">
              <rect x="3" y="3" width="18" height="18" rx="2" />
              <circle cx="9" cy="9" r="2" />
              <path d="m21 15-4.5-4.5L6 21" />
            </svg>
          </div>
        </div>

        {/* Live sync strip */}
        <div className="mt-6 pt-4 border-t border-white/8 flex items-center justify-between">
          <span className="text-white/40 text-[10px] font-medium">
            متصل بالنظام الداخلي
          </span>
          <span className="flex items-center gap-1.5 text-[10px] font-bold text-gold">
            <span className="w-1.5 h-1.5 rounded-full bg-gold animate-pulse" />
            بيانات حية
          </span>
        </div>
      </div>

      {/* Phone mockup overlapping */}
      <div className="absolute -bottom-8 -left-2 sm:-left-6 w-[88px] rounded-[20px] border-2 border-white/15 bg-navy/80 backdrop-blur p-1.5 shadow-2xl shadow-navy-dark/60 rotate-[-4deg]">
        <div className="rounded-[14px] bg-ivory p-2 h-[150px]">
          <div className="h-8 rounded-md bg-navy/10 mb-2" />
          <div className="h-1.5 w-4/5 rounded bg-navy/15 mb-1.5" />
          <div className="h-1.5 w-3/5 rounded bg-navy/15 mb-3" />
          <div className="rounded-md bg-gold text-white text-[8px] font-bold text-center py-1.5">
            تتبع طلبك
          </div>
        </div>
      </div>
    </div>
  );
}
