"use client";

import React, { useEffect, useRef, useState } from "react";
import GrowJourneyViz from "@/components/visuals/GrowJourneyViz";

export default function GrowSection() {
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
      { threshold: 0.1, rootMargin: "-80px" }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="grow"
      className="relative py-24 lg:py-32 bg-ivory overflow-hidden"
    >
      <div className="mx-auto max-w-[1400px] px-6 lg:px-10">
        <div className="flex flex-col lg:flex-row items-start gap-14 lg:gap-16">
          {/* Text Content */}
          <div
            className={`lg:w-[36%] transition-all duration-700 ${
              revealed ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
            }`}
          >
            <span className="inline-block text-gold font-bold text-xs tracking-[0.2em] mb-4">
              06 / GROW
            </span>
            <h2 className="text-navy font-extrabold text-3xl md:text-4xl lg:text-5xl leading-[1.15] mb-6">
              مش بس ننظم أعمالك…
              <br />
              نساعدك تنمّيها.
            </h2>
            <p className="text-navy/60 text-lg leading-relaxed mb-8">
              نربط التقنية بالتواجد والنمو والوصول إلى العملاء.
            </p>
            <ul className="flex flex-col gap-3">
              {[
                "إدارة المحتوى والهوية البصرية",
                "التصاميم والفيديوهات الإعلانية",
                "الحملات التسويقية وصفحات الهبوط",
                "إدارة قنوات التواصل",
                "ربط التسويق بالمبيعات",
                "قياس النتائج وتطوير تجربة العميل",
              ].map((item) => (
                <li
                  key={item}
                  className="flex items-center gap-3 text-navy/70 text-sm font-medium"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-gold shrink-0" />
                  {item}
                </li>
              ))}
            </ul>
          </div>

          {/* Campaign journey — content → customer → sale, one connected scene */}
          <div
            className={`lg:w-[64%] w-full transition-all duration-700 delay-150 ${
              revealed ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
            }`}
          >
            <GrowJourneyViz className="w-full" />
          </div>
        </div>
      </div>
    </section>
  );
}
