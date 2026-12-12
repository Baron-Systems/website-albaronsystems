import React from "react";
import { ils } from "@/lib/currency";

const kpis = [
  { label: "مبيعات اليوم", value: ils("٤٥٬٢٠٠"), accent: true },
  { label: "أصناف منخفضة", value: "٧", accent: false },
  { label: "ذمم مستحقة", value: "٨٬٣٠٠", accent: false },
];

const modules = ["المبيعات", "المخزون", "الحسابات", "العملاء", "التقارير"];

const bars = [45, 70, 50, 85, 60, 95, 72, 88, 55, 78, 64, 92];

export default function HeroDashboard() {
  return (
    <div className="relative">
      {/* Glow behind */}
      <div className="absolute -inset-6 bg-gold/15 blur-[60px] rounded-full pointer-events-none" />

      {/* Window */}
      <div className="relative rounded-2xl border border-white/10 bg-white/[0.05] backdrop-blur-md p-6 lg:p-7 shadow-2xl shadow-navy-dark/40">
        {/* Window header */}
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-2">
            <div className="w-2.5 h-2.5 rounded-full bg-white/15" />
            <div className="w-2.5 h-2.5 rounded-full bg-white/15" />
            <div className="w-2.5 h-2.5 rounded-full bg-white/15" />
          </div>
          <span className="text-white/30 text-[11px] font-medium tracking-[0.15em]">
            AL BARON ERP
          </span>
        </div>

        {/* KPI row */}
        <div className="grid grid-cols-3 gap-3 mb-6">
          {kpis.map((kpi) => (
            <div
              key={kpi.label}
              className="rounded-xl border border-white/8 bg-white/[0.04] p-3.5"
            >
              <div className="text-white/40 text-[10px] font-medium mb-1.5">
                {kpi.label}
              </div>
              <div
                className={`font-extrabold text-base lg:text-lg ${
                  kpi.accent ? "text-gold" : "text-white"
                }`}
              >
                {kpi.value}
              </div>
            </div>
          ))}
        </div>

        {/* Chart */}
        <div className="rounded-xl border border-white/8 bg-white/[0.04] p-4 mb-6">
          <div className="flex items-center justify-between mb-3">
            <span className="text-white/40 text-[10px] font-medium">
              أداء المبيعات
            </span>
            <span className="flex items-center gap-1.5 text-[10px] font-bold text-gold">
              <span className="w-1.5 h-1.5 rounded-full bg-gold animate-pulse" />
              لحظي
            </span>
          </div>
          <div className="flex items-end gap-1.5 h-16">
            {bars.map((h, i) => (
              <div
                key={i}
                className={`flex-1 rounded-t-sm transition-all duration-300 ${
                  i === bars.length - 1
                    ? "bg-gold"
                    : "bg-white/15 hover:bg-gold/50"
                }`}
                style={{ height: `${h}%` }}
              />
            ))}
          </div>
        </div>

        {/* Connected modules strip */}
        <div className="relative">
          <div className="absolute top-1/2 right-4 left-4 h-px bg-gradient-to-l from-transparent via-gold/40 to-transparent -translate-y-1/2" />
          <div className="relative flex items-center justify-between">
            {modules.map((m) => (
              <div key={m} className="flex flex-col items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-navy border-2 border-gold" />
                <span className="text-white/55 text-[10px] font-medium whitespace-nowrap">
                  {m}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
