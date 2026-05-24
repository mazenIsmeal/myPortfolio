"use client";

import { useState } from "react";
import { useTheme } from "./ThemeProvider";
import { useLocale } from "next-intl";
import { useTranslations } from "use-intl";
import ChangeLang from "./ChangeLang";

// const navLinks = ["Services", "Skills", "Portfolio", "Contact"];
const navLinks = [
  {
    en: "Services",
    ar: "الخدمات",
    href: "services",
  },
  {
    en: "Skills",
    ar: "المهارات",
    href: "skills",
  },
  {
    en: "Portfolio",
    ar: "الأعمال",
    href: "portfolio",
  },
  {
    en: "Contact",
    ar: "تواصل",
    href: "contact",
  },
];

export default function Navbar() {
  const { theme, toggle } = useTheme();
  const [menuOpen, setMenuOpen] = useState(false);
  const locale = useLocale();

  const tr = useTranslations('Navbar');

  const closeMenu = () => setMenuOpen(false);

  return (
    <>
      <nav
        className="flex items-center justify-between px-[5%] py-5 sticky top-0 z-50"
        style={{
          background: "var(--body-bg)",
          borderBottom: "2.5px solid var(--border-color)",
          transition: "background 0.3s",
        }}
      >
        {/* Logo */}
        <div
          className="text-2xl font-bold"
          style={{ fontFamily: "'Caveat', cursive", color: "var(--text)" }}
        >
          M.A
          <span
            className="ml-1 px-2 py-0.5 rounded-sm text-xl"
            style={{
              background: "var(--yellow)",
              border: "2px solid var(--border-color)",
              color: "var(--ink)",
            }}
          >
            dev
          </span>
        </div>

        {/* Desktop Links */}
        <ul className="hidden md:flex gap-8 list-none">
        {navLinks.map((item) => (
          <li key={item.href}>
            <a
              href={`#${item.href.toLocaleLowerCase()}`}
              className="text-sm font-medium transition-opacity hover:opacity-60"
              style={{ color: "var(--text)", textDecoration: "none" }}
            >
              {locale === "ar" ? item.ar : item.en}
            </a>
          </li>
        ))}
      </ul>

        {/* Right: theme toggle + hire + hamburger */}
        <div className="flex items-center gap-3">
          {/* Dark/Light Toggle */}
          <button
            onClick={toggle}
            className="w-10 h-10 rounded-sm flex items-center justify-center text-lg"
            style={{
              border: "2px solid var(--border-color)",
              background: "var(--card-bg)",
              color: "var(--text)",
              boxShadow: "2px 2px 0 var(--border-color)",
              cursor: "pointer",
              transition: "transform 0.15s, box-shadow 0.15s",
            }}
            onMouseEnter={(e) => {
              (e.currentTarget as HTMLElement).style.transform = "translate(-1px,-1px)";
              (e.currentTarget as HTMLElement).style.boxShadow = "3px 3px 0 var(--border-color)";
            }}
            onMouseLeave={(e) => {
              (e.currentTarget as HTMLElement).style.transform = "translate(0,0)";
              (e.currentTarget as HTMLElement).style.boxShadow = "2px 2px 0 var(--border-color)";
            }}
            aria-label="Toggle theme"
          >
            {theme === "light" ? "🌙" : "☀️"}
          </button>
            <ChangeLang />
          {/* Hire Me — desktop only */}
          <a
            href="#contact"
            className="hidden md:inline-block text-sm font-medium px-5 py-2 rounded-sm"
            style={{
              background: "var(--ink)",
              color: "var(--body-bg)",
              border: "2px solid var(--border-color)",
              boxShadow: "3px 3px 0 var(--border-color)",
              textDecoration: "none",
              transition: "transform 0.15s, box-shadow 0.15s",
            }}
            onMouseEnter={(e) => {
              (e.currentTarget as HTMLElement).style.transform = "translate(-2px,-2px)";
              (e.currentTarget as HTMLElement).style.boxShadow = "5px 5px 0 var(--border-color)";
            }}
            onMouseLeave={(e) => {
              (e.currentTarget as HTMLElement).style.transform = "translate(0,0)";
              (e.currentTarget as HTMLElement).style.boxShadow = "3px 3px 0 var(--border-color)";
            }}
          >
            {tr('HireMe')}
          </a>

          {/* Hamburger — mobile only */}
          <button
            onClick={() => setMenuOpen((v) => !v)}
            className="md:hidden w-10 h-10 rounded-sm flex flex-col items-center justify-center gap-1.5"
            style={{
              border: "2px solid var(--border-color)",
              background: "var(--card-bg)",
              cursor: "pointer",
              boxShadow: "2px 2px 0 var(--border-color)",
              transition: "transform 0.15s, box-shadow 0.15s",
            }}
            aria-label="Toggle menu"
          >
            <span
              style={{
                display: "block",
                width: "18px",
                height: "2px",
                background: "var(--text)",
                borderRadius: "2px",
                transition: "transform 0.25s, opacity 0.25s",
                transform: menuOpen ? "translateY(6px) rotate(45deg)" : "none",
              }}
            />
            <span
              style={{
                display: "block",
                width: "18px",
                height: "2px",
                background: "var(--text)",
                borderRadius: "2px",
                transition: "opacity 0.25s",
                opacity: menuOpen ? 0 : 1,
              }}
            />
            <span
              style={{
                display: "block",
                width: "18px",
                height: "2px",
                background: "var(--text)",
                borderRadius: "2px",
                transition: "transform 0.25s, opacity 0.25s",
                transform: menuOpen ? "translateY(-6px) rotate(-45deg)" : "none",
              }}
            />
          </button>
        </div>
      </nav>

      {/* Mobile Drawer */}
      <div
        className="md:hidden fixed inset-0 z-40"
        style={{
          pointerEvents: menuOpen ? "auto" : "none",
        }}
      >
        {/* Backdrop */}
        <div
          onClick={closeMenu}
          style={{
            position: "absolute",
            inset: 0,
            background: "rgba(0,0,0,0.4)",
            opacity: menuOpen ? 1 : 0,
            transition: "opacity 0.3s",
          }}
        />

        {/* Drawer panel */}
        <div
          style={{
            position: "absolute",
            top: 0,
            right: 0,
            width: "75%",
            maxWidth: "300px",
            height: "100%",
            background: "var(--body-bg)",
            borderLeft: "2.5px solid var(--border-color)",
            boxShadow: "-6px 0 0 var(--border-color)",
            transform: menuOpen ? "translateX(0)" : "translateX(100%)",
            transition: "transform 0.3s cubic-bezier(0.4,0,0.2,1)",
            display: "flex",
            flexDirection: "column",
            padding: "2rem 1.5rem",
          }}
        >
          {/* Drawer header */}
          <div className="flex items-center justify-between mb-10">
            <div
              className="text-2xl font-bold"
              style={{ fontFamily: "'Caveat', cursive", color: "var(--text)" }}
            >
              M.A<span
                className="ml-1 px-2 py-0.5 rounded-sm text-xl"
                style={{
                  background: "var(--yellow)",
                  border: "2px solid var(--border-color)",
                  color: "var(--ink)",
                }}
              >dev</span>
            </div>
            <button
              onClick={closeMenu}
              className="w-9 h-9 flex items-center justify-center rounded-sm text-lg font-bold"
              style={{
                border: "2px solid var(--border-color)",
                background: "var(--card-bg)",
                color: "var(--text)",
                cursor: "pointer",
                boxShadow: "2px 2px 0 var(--border-color)",
              }}
              aria-label="Close menu"
            >
              ✕
            </button>
          </div>

          {/* Nav links */}
          <ul className="list-none flex flex-col gap-2 flex-1">
            {navLinks.map((item, i) => (
              <li key={item.href}>
                <a
                  href={`#${item.href.toLocaleLowerCase()}`}
                  onClick={closeMenu}
                  className="flex items-center gap-3 px-4 py-3 rounded-sm font-bold text-lg w-full"
                  style={{
                    fontFamily: "'Caveat', cursive",
                    color: "var(--text)",
                    textDecoration: "none",
                    border: "2px solid var(--border-color)",
                    background: "var(--card-bg)",
                    boxShadow: "3px 3px 0 var(--border-color)",
                    transition: "transform 0.15s, box-shadow 0.15s",
                    animationDelay: `${i * 60}ms`,
                  }}
                  onMouseEnter={(e) => {
                    (e.currentTarget as HTMLElement).style.transform = "translate(-2px,-2px)";
                    (e.currentTarget as HTMLElement).style.boxShadow = "5px 5px 0 var(--border-color)";
                  }}
                  onMouseLeave={(e) => {
                    (e.currentTarget as HTMLElement).style.transform = "translate(0,0)";
                    (e.currentTarget as HTMLElement).style.boxShadow = "3px 3px 0 var(--border-color)";
                  }}
                >
                  <span style={{ color: "var(--yellow)", fontSize: "1rem" }}>✦</span>
                  {locale === "ar" ? item.ar : item.en}
                </a>
              </li>
            ))}
          </ul>

          {/* Bottom CTA */}
          <a
            href="#contact"
            onClick={closeMenu}
            className="mt-6 flex items-center justify-center gap-2 py-3 px-6 rounded-sm font-semibold text-base"
            style={{
              fontFamily: "'Caveat', cursive",
              background: "var(--ink)",
              color: "var(--body-bg)",
              border: "2px solid var(--border-color)",
              boxShadow: "4px 4px 0 var(--yellow)",
              textDecoration: "none",
              transition: "transform 0.15s, box-shadow 0.15s",
              fontSize: "1.1rem",
            }}
          >
            {tr('HireMe')}
          </a>
        </div>
      </div>
    </>
  );
}