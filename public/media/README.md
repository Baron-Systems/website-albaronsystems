# Media assets — homepage

Real images live in `public/` root. Two sections use designed, coded
scenes under `components/visuals/` (scroll-driven, dummy content by
intent — not empty placeholders).

## Live images (in `public/` root)

| File | Where it appears |
| --- | --- |
| `business-system-main.png` | أنظمة إدارة الأعمال — full product composition |
| `custom-solution-clinic-web.png` | الحلول المخصصة — client-facing website layer |
| `custom-solution-clinic-dashboard.png` | الحلول المخصصة — internal dashboard layer |
| `digital-platform-showcase.png` | التجارب الرقمية — multi-device composition |
| `pos-system-main.png` | نقاط البيع — full hardware composition |

## Designed scenes (coded, scroll-driven)

| Section | Component | Concept |
| --- | --- | --- |
| تجهيز وتشغيل الأعمال | `components/visuals/OperateFlowViz.tsx` | قبل → تجهيز → جاهز للتشغيل |
| التسويق والنمو | `components/visuals/GrowJourneyViz.tsx` | محتوى → تحويل → بيع ونتيجة |

Shared driver: `lib/useScrollProgress.ts`.
