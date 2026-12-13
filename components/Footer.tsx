import React from "react";
import Link from "next/link";
import { getContact, getSolutionList } from "@/lib/content";
import { emailHref, phoneHref, whatsappHref } from "@/lib/content/links";


const companyLinks = [
  { label: "عن البارون", href: "/#about" },
  { label: "كيف نعمل", href: "/#how-we-work" },
  { label: "الأخبار", href: "/news" },
  { label: "المقالات", href: "/articles" },
  { label: "المعرض", href: "/gallery" },
  { label: "تواصل معنا", href: "/#contact" },
];

function getNavGroups() {
  const contact = getContact();
  const solutionLinks = getSolutionList().map((s) => ({
    label: s.name,
    href: `/solutions/${encodeURIComponent(s.slug)}`,
  }));
  const contactLinks = [
    { label: "الهاتف", href: phoneHref(contact) },
    { label: "واتساب", href: whatsappHref(contact) },
    { label: "البريد الإلكتروني", href: emailHref(contact) },
  ];
  return [
    { title: "الحلول", links: solutionLinks },
    { title: "الشركة", links: companyLinks },
    { title: "التواصل", links: contactLinks },
  ];
}

/* A mark with the brand's gold accent dot restored over the white version */
function BaronMark({ size }: { size: number }) {
  return (
    <span className="relative inline-block">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/logo-mark.png"
        alt="Al Baron"
        className="h-auto brightness-0 invert"
        style={{ width: size }}
        draggable={false}
      />
      <span
        aria-hidden="true"
        className="absolute rounded-full bg-gold"
        style={{ left: "29.5%", top: "63%", width: "5.5%", height: "6.5%" }}
      />
    </span>
  );
}

function NavGroup({ title, links }: { title: string; links: { label: string; href: string }[] }) {
  return (
    <div>
      <h4 className="text-white font-bold text-base mb-4 tracking-wide">
        {title}
      </h4>
      <ul className="flex flex-col gap-2.5">
        {links.map((link) => (
          <li key={link.href + link.label}>
            <Link
              href={link.href}
              className="inline-block text-ivory/70 hover:text-gold hover:-translate-x-0.5 text-[14px] leading-relaxed transition-all duration-200"
            >
              {link.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function Footer() {
  const navGroups = getNavGroups();

  return (
    <footer className="bg-navy text-white">
      <div className="mx-auto max-w-[1400px] px-6 lg:px-10 py-10 lg:py-12">
        {/* Desktop / tablet — compact RTL grid */}
        <div className="hidden md:grid grid-cols-[1.4fr_0.85fr_0.85fr_0.85fr] lg:grid-cols-[1.5fr_0.9fr_0.9fr_0.9fr] gap-x-10">
          {/* Brand signature */}
          <div className="flex flex-col items-center text-center justify-self-start">
            <BaronMark size={66} />
            <div className="mt-3">
              <span className="block text-white font-extrabold text-[19px] tracking-[0.14em] leading-none">
                AL BARON
              </span>
              <span className="mt-2 block text-ivory/45 text-[10.5px] font-medium tracking-[0.34em]">
                S Y S T E M S
              </span>
            </div>
            <span className="mt-5 flex items-center gap-2">
              <span className="w-1 h-1 rounded-full bg-gold" />
              <span className="w-9 h-px bg-gold/70" />
            </span>
            <p className="mt-5 text-ivory/65 text-[15px] font-medium leading-relaxed">
              نبني. نربط. نشغّل. نطوّر.
            </p>
          </div>

          {navGroups.map((group) => (
            <NavGroup key={group.title} title={group.title} links={group.links} />
          ))}
        </div>

        {/* Mobile — signature + accordions */}
        <div className="md:hidden flex flex-col items-center text-center">
          <BaronMark size={64} />
          <div className="mt-3">
            <span className="block text-white font-extrabold text-[19px] tracking-[0.14em] leading-none">
              AL BARON
            </span>
            <span className="mt-2 block text-ivory/45 text-[10.5px] font-medium tracking-[0.34em]">
              S Y S T E M S
            </span>
          </div>
          <span className="mt-5 flex items-center gap-2">
            <span className="w-1 h-1 rounded-full bg-gold" />
            <span className="w-9 h-px bg-gold/70" />
          </span>
          <p className="mt-5 text-ivory/65 text-[15px] font-medium leading-relaxed mb-9">
            نبني. نربط. نشغّل. نطوّر.
          </p>

          <div className="w-full max-w-[420px]">
            {navGroups.map((group) => (
              <details
                key={group.title}
                className="group border-t border-white/10 last:border-b"
              >
                <summary className="flex items-center justify-between py-4 cursor-pointer list-none [&::-webkit-details-marker]:hidden">
                  <span className="text-white/90 font-bold text-base">
                    {group.title}
                  </span>
                  <svg
                    width="14"
                    height="14"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="#b38942"
                    strokeWidth="2.2"
                    strokeLinecap="round"
                    className="transition-transform duration-300 group-open:rotate-45"
                  >
                    <path d="M12 5v14M5 12h14" />
                  </svg>
                </summary>
                <ul className="pb-5 pt-1 flex flex-col gap-3 items-center">
                  {group.links.map((link) => (
                    <li key={link.href + link.label}>
                      <Link
                        href={link.href}
                        className="inline-block text-ivory/70 hover:text-gold hover:-translate-x-0.5 text-[14px] leading-relaxed transition-all duration-200"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </details>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-white/10">
        <div className="mx-auto max-w-[1400px] px-6 lg:px-10 py-5 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-white/45 text-xs">
            © {new Date().getFullYear()} Al Baron Systems — جميع الحقوق محفوظة.
          </p>
          <div className="flex items-center gap-6">
            <a
              href="#"
              className="text-white/40 hover:text-white/75 text-xs transition-colors"
            >
              سياسة الخصوصية
            </a>
            <a
              href="#"
              className="text-white/40 hover:text-white/75 text-xs transition-colors"
            >
              الشروط والأحكام
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
