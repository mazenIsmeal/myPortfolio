"use client";

import { useTranslations } from "next-intl";

const socials = [
  { label: "fb", href: "https://www.facebook.com/mazen.manchester.3", title: "Facebook" },
  { label: "in", href: "https://www.linkedin.com/in/mazen-ashraf-25114b320/", title: "LinkedIn" },
  { label: "wa", href: "https://wa.me/201098797449", title: "WhatsApp" },
];

export default function Footer() {
  const tr = useTranslations('footer');
  return (
    <footer
      className="px-[5%] py-8 flex flex-wrap items-center justify-between gap-4"
      style={{ borderTop: "2.5px solid var(--border-color)" }}
    >
      <div
        className="text-xl font-bold"
        style={{ fontFamily: "'Caveat', cursive", color: "var(--text)" }}
      >
        {tr('footerName')}
      </div>
      <div className="text-xs" style={{ color: "var(--text-muted)" }}>
        {tr('text')}
      </div>
      <div className="flex gap-3">
        {socials.map((s) => (
          <a
            key={s.label}
            href={s.href}
            target="_blank"
            rel="noopener noreferrer"
            title={s.title}
            className="w-9 h-9 flex items-center justify-center rounded-sm text-xs font-bold"
            style={{
              border: "2px solid var(--border-color)",
              color: "var(--text)",
              textDecoration: "none",
              boxShadow: "2px 2px 0 var(--border-color)",
              transition: "transform 0.15s, box-shadow 0.15s",
            }}
            onMouseEnter={(e) => {
              (e.currentTarget as HTMLElement).style.transform = "translate(-2px,-2px)";
              (e.currentTarget as HTMLElement).style.boxShadow = "4px 4px 0 var(--border-color)";
            }}
            onMouseLeave={(e) => {
              (e.currentTarget as HTMLElement).style.transform = "translate(0,0)";
              (e.currentTarget as HTMLElement).style.boxShadow = "2px 2px 0 var(--border-color)";
            }}
          >
            {s.label}
          </a>
        ))}
      </div>
    </footer>
  );
}
