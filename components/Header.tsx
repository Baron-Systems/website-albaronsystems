"use client";

import React, { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import SolutionsMegaMenu from "./SolutionsMegaMenu";
import type { SolutionSummary } from "@/lib/content/types";

interface NavItem {
  label: string;
  href: string;
  hasMega?: boolean;
  children?: { label: string; href: string }[];
}

const mediaLinks = [
  { label: "الأخبار", href: "/news" },
  { label: "المقالات", href: "/articles" },
  { label: "المعرض", href: "/gallery" },
];

const navItems: NavItem[] = [
  { label: "الحلول", href: "/#solutions", hasMega: true },
  { label: "كيف نعمل", href: "/#how-we-work" },
  { label: "لماذا البارون", href: "/#why-albaron" },
  { label: "المركز الإعلامي", href: "/news", children: mediaLinks },
  { label: "عن البارون", href: "/#about" },
  { label: "تواصل معنا", href: "/#contact" },
];

export default function Header({
  variant = "light",
  solutions,
}: {
  variant?: "light" | "dark";
  solutions: SolutionSummary[];
}) {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [overDark, setOverDark] = useState(variant === "dark");
  const [megaOpen, setMegaOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const headerRef = useRef<HTMLElement>(null);
  const megaTimeoutRef = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);

  // Re-initialize header state synchronously on every route change,
  // before the new page paints — prevents stale state/flash.
  const [prevPath, setPrevPath] = useState(pathname);
  if (prevPath !== pathname) {
    setPrevPath(pathname);
    setScrolled(false);
    setOverDark(variant === "dark");
    setMegaOpen(false);
    setDropdownOpen(false);
    setMobileOpen(false);
  }

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 10);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Re-query the new page's hero and re-create the observer on each
  // route change — never observe a detached element from a previous page.
  useEffect(() => {
    if (variant !== "dark") return;
    const hero = document.querySelector<HTMLElement>("[data-hero-dark]");
    const io = new IntersectionObserver(
      ([entry]) => setOverDark(entry.isIntersecting),
      { rootMargin: "-80px 0px 0px 0px" }
    );
    if (hero) io.observe(hero);
    // Post-restoration recheck: covers scroll position and the
    // no-hero fallback once the new route has painted.
    const raf = requestAnimationFrame(() => {
      setScrolled(window.scrollY > 10);
      if (!hero) setOverDark(false);
    });
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
    };
  }, [variant, pathname]);

  const darkTop = variant === "dark" && overDark;
  const darkGlass = darkTop && scrolled;
  const lightGlass = scrolled && !darkGlass;

  const handleMegaEnter = () => {
    if (megaTimeoutRef.current) clearTimeout(megaTimeoutRef.current);
    setMegaOpen(true);
  };

  const handleMegaLeave = () => {
    megaTimeoutRef.current = setTimeout(() => setMegaOpen(false), 180);
  };

  const dropdownTimeoutRef = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  const handleDropdownEnter = () => {
    if (dropdownTimeoutRef.current) clearTimeout(dropdownTimeoutRef.current);
    setDropdownOpen(true);
  };
  const handleDropdownLeave = () => {
    dropdownTimeoutRef.current = setTimeout(() => setDropdownOpen(false), 180);
  };

  return (
    <header
      ref={headerRef}
      className={`fixed top-0 inset-x-0 z-50 border-b transition-all duration-300 ${
        darkGlass
          ? "bg-[rgba(1,35,80,0.88)] backdrop-blur-[14px] border-white/10"
          : lightGlass
            ? "bg-[rgba(247,246,243,0.94)] backdrop-blur-[14px] border-navy/8"
            : "bg-transparent border-transparent"
      }`}
    >
      <div className="mx-auto max-w-[1400px] px-6 lg:px-10">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <Link
            href="/"
            className="relative flex items-center shrink-0 transition-transform duration-300 hover:scale-105"
            aria-label="Al Baron Systems - الصفحة الرئيسية"
          >
            <img
              src="/logo.png"
              alt="Al Baron Systems"
              className={`w-[110px] md:w-[125px] lg:w-[135px] h-auto object-contain transition-opacity duration-300 ${
                darkTop ? "opacity-0" : "opacity-100"
              }`}
              draggable={false}
            />
            <img
              src="/logo.png"
              alt=""
              aria-hidden="true"
              className={`absolute inset-0 w-full h-auto object-contain brightness-0 invert transition-opacity duration-300 pointer-events-none ${
                darkTop ? "opacity-100" : "opacity-0"
              }`}
              draggable={false}
            />
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center gap-0.5 xl:gap-1">
            {navItems.map((item) => (
              <div
                key={item.label}
                className="relative"
                onMouseEnter={item.hasMega ? handleMegaEnter : item.children ? handleDropdownEnter : undefined}
                onMouseLeave={item.hasMega ? handleMegaLeave : item.children ? handleDropdownLeave : undefined}
                onFocus={item.children ? handleDropdownEnter : undefined}
                onBlur={item.children ? handleDropdownLeave : undefined}
              >
                <Link
                  href={item.href}
                  className={`relative px-2.5 xl:px-4 py-2 text-[15px] xl:text-base font-semibold whitespace-nowrap transition-colors duration-300 rounded-md ${
                    darkTop
                      ? "text-ivory/90 hover:text-gold hover:bg-white/5"
                      : "text-navy/80 hover:text-navy hover:bg-navy/[0.03]"
                  }`}
                >
                  {item.label}
                  {(item.hasMega || item.children) && (
                    <span className="inline-block ms-1 text-[10px] opacity-50">
                      ▼
                    </span>
                  )}
                </Link>

                {item.hasMega && megaOpen && (
                  <div
                    className="absolute top-full right-0 mt-3 animate-fade-in"
                    onMouseEnter={handleMegaEnter}
                    onMouseLeave={handleMegaLeave}
                  >
                    <SolutionsMegaMenu solutions={solutions} />
                  </div>
                )}

                {item.children && dropdownOpen && (
                  <div className="absolute top-full right-0 pt-3 animate-fade-in">
                    <div className="min-w-[200px] rounded-xl border border-navy/8 bg-white p-2 shadow-xl shadow-navy/10">
                      {item.children.map((child) => (
                        <Link
                          key={child.href}
                          href={child.href}
                          className="block rounded-lg px-4 py-2.5 text-[15px] font-semibold text-navy/80 transition-colors hover:bg-ivory hover:text-gold-dark"
                        >
                          {child.label}
                        </Link>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            ))}
          </nav>

          {/* CTA + Mobile toggle */}
          <div className="flex items-center gap-4">
            <Link
              href="/#contact"
              className="hidden md:inline-flex items-center justify-center h-11 px-7 rounded-full bg-gold text-white text-sm font-semibold shadow-sm hover:bg-gold-dark transition-colors duration-200"
            >
              ابدأ معنا
            </Link>

            <button
              className={`lg:hidden p-2 transition-colors duration-300 ${
                darkTop ? "text-ivory" : "text-navy"
              }`}
              onClick={() => setMobileOpen(!mobileOpen)}
              aria-label="القائمة"
            >
              <svg
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
              >
                {mobileOpen ? (
                  <>
                    <line x1="18" y1="6" x2="6" y2="18" />
                    <line x1="6" y1="6" x2="18" y2="18" />
                  </>
                ) : (
                  <>
                    <line x1="3" y1="6" x2="21" y2="6" />
                    <line x1="3" y1="12" x2="21" y2="12" />
                    <line x1="3" y1="18" x2="21" y2="18" />
                  </>
                )}
              </svg>
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileOpen && (
        <div className="lg:hidden bg-white/95 backdrop-blur-xl border-t border-navy/5 overflow-hidden animate-slide-down">
          <div className="mx-auto max-w-[1400px] px-6 py-6 flex flex-col gap-2">
            {navItems.flatMap((item) => (item.children ?? [item])).map((item) => (
              <Link
                key={item.label}
                href={item.href}
                className="py-3 px-4 text-navy/80 font-medium hover:text-navy hover:bg-navy/[0.03] rounded-lg transition-colors"
                onClick={() => setMobileOpen(false)}
              >
                {item.label}
              </Link>
            ))}
            <Link
              href="/#contact"
              className="mt-2 inline-flex items-center justify-center h-12 px-6 rounded-full bg-gold text-white font-semibold"
              onClick={() => setMobileOpen(false)}
            >
              ابدأ معنا
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
