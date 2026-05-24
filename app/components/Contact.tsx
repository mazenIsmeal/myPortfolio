"use client";

import { useTranslations } from "next-intl";

export default function Contact() {
  const tr = useTranslations('contact');

  return (
    <section
      id="contact"
      className="px-[5%] py-20 relative overflow-hidden"
      style={{
        borderTop: "2.5px solid var(--border-color)",
        backgroundImage:
          "repeating-linear-gradient(45deg,transparent,transparent 20px,rgba(245,197,24,0.05) 20px,rgba(245,197,24,0.05) 21px)",
      }}
    >
      <div
        className="max-w-2xl mx-auto text-center p-16 rounded-md relative"
        style={{
          background: "var(--ink)",
          border: "2.5px solid var(--border-color)",
          boxShadow: "8px 8px 0 var(--yellow)",
        }}
      >
        <h2
          className="font-bold mb-4"
          style={{
            fontFamily: "'Caveat', cursive",
            fontSize: "clamp(2rem,4vw,2.5rem)",
            color: "var(--body-bg)",
          }}
        >
          {tr('one')}<br />{tr('two')}
        </h2>
        <p className="mb-8 leading-relaxed text-sm font-bold" style={{ color: "gray" }}>
              {tr('three')}
        </p>
        <a
          href="https://wa.me/201098797449"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-block px-8 py-3 rounded-sm font-semibold text-sm"
          style={{
            background: "var(--yellow)",
            color: "var(--ink)",
            border: "2px solid var(--yellow)",
            boxShadow: "4px 4px 0 rgba(255,255,255,0.25)",
            textDecoration: "none",
            transition: "transform 0.15s, box-shadow 0.15s",
          }}
          onMouseEnter={(e) => {
            (e.currentTarget as HTMLElement).style.transform = "translate(-2px,-2px)";
            (e.currentTarget as HTMLElement).style.boxShadow = "6px 6px 0 rgba(255,255,255,0.25)";
          }}
          onMouseLeave={(e) => {
            (e.currentTarget as HTMLElement).style.transform = "translate(0,0)";
            (e.currentTarget as HTMLElement).style.boxShadow = "4px 4px 0 rgba(255,255,255,0.25)";
          }}
        >
          {tr('btn')}
        </a>
      </div>
    </section>
  );
}
