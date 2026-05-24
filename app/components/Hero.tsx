"use client";
import {useTranslations} from 'next-intl';

export default function Hero() {
  const t = useTranslations('Hero');

  return (
    <section
      className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center min-h-[88vh] px-[5%] py-20"
    >
      {/* Left */}
      <div>
        <div
          className="inline-flex items-center gap-2 px-3 py-1 text-xs font-medium mb-6 rounded-sm"
          style={{
            background: "var(--yellow-light)",
            border: "2px solid var(--border-color)",
            color: "var(--text)",
          }}
        >
          <span>✦</span> {t('available')}
        </div>

        <h1
          className="font-bold leading-tight mb-6"
          style={{
            fontFamily: "'Caveat', cursive",
            fontSize: "clamp(3rem, 6vw, 5rem)",
            color: "var(--text)",
          }}
        >
          {t('Idesign')}{" "}
          <span className="relative inline-block">
            {t('top')}
            <span
              className="absolute left-0 right-0 -bottom-1 -z-10 rotate-[-1deg] h-3"
              style={{ background: "var(--yellow)" }}
            />
          </span>{" "}
          {t('websites')}.
        </h1>

        <p
          className="text-base leading-relaxed mb-10 max-w-md"
          style={{ color: "var(--text-muted)" }}
        >
          {t('Hi, I&apos;m')} <strong style={{ color: "var(--text)" }}>{t('name')}</strong> 
          {t('text')}
        </p>

        <div className="flex gap-4 flex-wrap">
          <a
            href="#portfolio"
            className="px-7 py-3 rounded-sm text-sm font-medium"
            style={{
              background: "var(--ink)",
              color: "var(--body-bg)",
              border: "2px solid var(--border-color)",
              boxShadow: "4px 4px 0 var(--border-color)",
              textDecoration: "none",
              transition: "transform 0.15s, box-shadow 0.15s",
            }}
            onMouseEnter={(e) => {
              (e.currentTarget as HTMLElement).style.transform = "translate(-2px,-2px)";
              (e.currentTarget as HTMLElement).style.boxShadow = "6px 6px 0 var(--border-color)";
            }}
            onMouseLeave={(e) => {
              (e.currentTarget as HTMLElement).style.transform = "translate(0,0)";
              (e.currentTarget as HTMLElement).style.boxShadow = "4px 4px 0 var(--border-color)";
            }}
          >
            {t('View Portfolio')}
          </a>
          <a
            href="#contact"
            className="px-7 py-3 rounded-sm text-sm font-medium"
            style={{
              background: "transparent",
              color: "var(--text)",
              border: "2px solid var(--border-color)",
              boxShadow: "4px 4px 0 var(--border-color)",
              textDecoration: "none",
              transition: "transform 0.15s, box-shadow 0.15s",
            }}
            onMouseEnter={(e) => {
              (e.currentTarget as HTMLElement).style.transform = "translate(-2px,-2px)";
              (e.currentTarget as HTMLElement).style.boxShadow = "6px 6px 0 var(--border-color)";
            }}
            onMouseLeave={(e) => {
              (e.currentTarget as HTMLElement).style.transform = "translate(0,0)";
              (e.currentTarget as HTMLElement).style.boxShadow = "4px 4px 0 var(--border-color)";
            }}
          >
            {t('contact')}
          </a>
        </div>
      </div>

      {/* Right — decorative card */}
      <div className="relative hidden md:flex justify-center items-center">
        <div
          className="rounded-md p-8 w-80 rotate-[1.5deg]"
          style={{
            background: "var(--card-bg)",
            border: "2.5px solid var(--border-color)",
            boxShadow: "8px 8px 0 var(--border-color)",
          }}
        >
          <div
            className="rounded flex flex-col items-center justify-center gap-2 mb-4 h-44"
            style={{
              background: "var(--yellow)",
              border: "2px solid var(--border-color)",
            }}
          >
            <span style={{ fontFamily: "'Caveat', cursive", fontSize: "3rem" }}>{"{ }"}</span>
            <span
              className="text-lg font-bold"
              style={{ fontFamily: "'Caveat', cursive", color: "var(--ink)" }}
            >
              {t('name')}
            </span>
          </div>
          <div className="flex flex-wrap gap-2">
            {["React", "Next.js", "Tailwind", "JavaScript"].map((t) => (
              <span
                key={t}
                className="text-xs font-medium px-2 py-0.5 rounded-sm"
                style={{
                  background: "var(--yellow-light)",
                  border: "1.5px solid var(--border-color)",
                  color: "var(--text)",
                }}
              >
                {t}
              </span>
            ))}
          </div>
        </div>

        {/* Floating labels */}
        {[
          { text: "✨ Clean Code", style: { top: "10%", right: "0", transform: "rotate(3deg)" } },
          { text: "⚡ Fast Delivery", style: { bottom: "15%", left: "0", transform: "rotate(-2deg)", background: "var(--yellow)" } },
          { text: "💡 Creative UI", style: { top: "45%", right: "-20px", transform: "rotate(1deg)" } },
        ].map((el, i) => (
          <div
            key={i}
            className="absolute text-sm font-bold px-3 py-1 rounded-sm"
            style={{
              fontFamily: "'Caveat', cursive",
              background: el.style.background ?? "var(--card-bg)",
              border: "2px solid var(--border-color)",
              boxShadow: "3px 3px 0 var(--border-color)",
              color: "var(--text)",
              ...el.style,
            }}
          >
            {el.text}
          </div>
        ))}
      </div>
    </section>
  );
}
