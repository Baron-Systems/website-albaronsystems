"use client";

import React from "react";
import Link from "next/link";

const solutions = [
  {
    num: "01",
    title: "أنظمة إدارة الأعمال",
    desc: "منظومة متكاملة تربط المبيعات والمخزون والحسابات والعمليات.",
    href: "/solutions/business-systems",
  },
  {
    num: "02",
    title: "الأنظمة والحلول المخصصة",
    desc: "نبني الحلول حول طريقة عملك الفعلية بدلاً من قوالب جاهزة.",
    href: "/solutions/custom-solutions",
  },
  {
    num: "03",
    title: "التجارب والمنصات الرقمية",
    desc: "مواقع ومنصات رقمية تعمل كجزء من منظومة أعمالك.",
    href: "/solutions/digital-experiences",
  },
  {
    num: "04",
    title: "نقاط البيع والتجهيز التقني",
    desc: "أجهزة وبرمجيات وعمليات تعمل معًا في بيئة متكاملة.",
    href: "/solutions/pos-equipment",
  },
  {
    num: "05",
    title: "تجهيز وتشغيل الأعمال",
    desc: "نساعدك في التجهيز الفعلي حتى يصبح الحل قابلاً للاستخدام.",
    href: "/solutions/implementation",
  },
  {
    num: "06",
    title: "التسويق والنمو",
    desc: "نربط التقنية بالتواجد والنمو ووصول العملاء.",
    href: "/solutions/growth",
  },
];

export default function SolutionsMegaMenu() {
  return (
    <div className="w-[720px] max-w-[92vw] bg-white/95 backdrop-blur-xl rounded-2xl shadow-2xl shadow-navy/8 border border-navy/5 p-6 overflow-hidden">
      <div className="grid grid-cols-2 gap-3">
        {solutions.map((sol) => (
          <Link
            key={sol.num}
            href={sol.href}
            className="group flex gap-4 p-4 rounded-xl hover:bg-ivory transition-colors duration-200"
          >
            <span className="text-gold font-bold text-sm tracking-wider shrink-0 mt-0.5">
              {sol.num}
            </span>
            <div>
              <h4 className="text-navy font-semibold text-sm mb-1 group-hover:text-gold transition-colors duration-200">
                {sol.title}
              </h4>
              <p className="text-navy/50 text-xs leading-relaxed">
                {sol.desc}
              </p>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
