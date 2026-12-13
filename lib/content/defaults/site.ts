import type { ContactContent, MediaPagesContent, SeoContent } from "../types";

/* Empty until filled in /admin — links fall back to their bare scheme. */
export const defaultContact: ContactContent = {
  phone: "",
  whatsapp: "",
  email: "",
};

/* Original page titles and descriptions — used until edited in /admin. */
export const defaultSeo: SeoContent = {
  home: {
    title: "Al Baron Systems — أنظمة البارون",
    description:
      "نبني ونربط ونشغّل الحلول التي يحتاجها عملك. أنظمة أعمال، حلول مخصصة، منصات رقمية، تجهيز وتشغيل وتسويق.",
  },
  news: {
    title: "الأخبار — Al Baron Systems",
    description: "آخر أخبار أنظمة البارون: مشاريع جديدة، شراكات، وإطلاقات.",
  },
  articles: {
    title: "المقالات — Al Baron Systems",
    description: "مقالات عملية عن إدارة الأعمال والأنظمة والتحول الرقمي والنمو.",
  },
  gallery: {
    title: "معرض الأعمال — Al Baron Systems",
    description: "صور من مشاريع وتجهيزات وأعمال أنظمة البارون مع عملائها.",
  },
};

/* Intro copy of the news / articles / gallery pages. */
export const defaultMediaPages: MediaPagesContent = {
  news: {
    kicker: "NEWS",
    title: "أخبار البارون",
    lead: "آخر أخبار أنظمة البارون: مشاريع جديدة، شراكات، وإطلاقات.",
    empty: "لا توجد أخبار منشورة بعد.",
    readMore: "اقرأ الخبر",
  },
  articles: {
    kicker: "INSIGHTS",
    title: "مقالات",
    lead: "أفكار وتجارب عملية في إدارة الأعمال والأنظمة والتحول الرقمي والنمو.",
    empty: "لا توجد مقالات منشورة بعد.",
    readMore: "اقرأ المقال",
  },
  gallery: {
    kicker: "GALLERY",
    title: "معرض الأعمال",
    lead: "لقطات من مشاريعنا وتجهيزاتنا وأعمالنا مع عملائنا.",
    empty: "لا توجد صور في المعرض بعد.",
    allLabel: "الكل",
  },
};
