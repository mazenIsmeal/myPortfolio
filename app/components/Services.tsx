"use client";

import { useTranslations } from "next-intl";

const services = [
  {
    icon: "🔍",
    title: "userResearch",
    desc: "userResearchDesc"
  },
  {
    icon: "🎨",
    title: "uiDesign",
    desc: "uiDesignDesc"
  },
  {
    icon: "🖼️",
    title: "frontendPerformance",
    desc: "frontendPerformanceDesc"
  },
  {
    icon: "💻",
    title: "nextjsDevelopment",
    desc: "nextjsDevelopmentDesc"
  },
  {
    icon: "💻",
    title: "stateManagement",
    desc: "stateManagementDesc"
  },
  {
    icon: "💻",
    title: "cleanCode",
    desc: "cleanCodeDesc"
  },
  {
    icon: "💻",
    title: "modernWeb",
    desc: "modernWebDesc"
  },
];

export default function Services() {

  const t = useTranslations('services');

  return (
    <section
      id="services"
      className="px-[5%] py-16"
      style={{ borderTop: "2.5px solid var(--border-color)" }}
    >
      <div className="mb-10">
        <p
          className="flex items-center gap-2 text-sm mb-2"
          style={{ fontFamily: "'Caveat', cursive", color: "var(--text-muted)" }}
        >
          <span className="inline-block w-6 h-0.5" style={{ background: "var(--border-color)" }} />
          {t("What I do")}
        </p>
        <h2
          className="font-bold leading-tight"
          style={{ fontFamily: "'Caveat', cursive", fontSize: "clamp(2rem,4vw,2.8rem)", color: "var(--text)" }}
        >
          {t("Services we're providing")}<br />{t("that derive 99% result 🤌")}
        </h2>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {services.map((s) => (
          <div
            key={s.title}
            className="p-6 rounded-sm group"
            style={{
              background: "var(--card-bg)",
              border: "2px solid var(--border-color)",
              boxShadow: "3px 3px 0 var(--border-color)",
              transition: "transform 0.2s, box-shadow 0.2s",
              cursor: "default",
            }}
            onMouseEnter={(e) => {
              (e.currentTarget as HTMLElement).style.transform = "translate(-3px,-3px)";
              (e.currentTarget as HTMLElement).style.boxShadow = "6px 6px 0 var(--border-color)";
            }}
            onMouseLeave={(e) => {
              (e.currentTarget as HTMLElement).style.transform = "translate(0,0)";
              (e.currentTarget as HTMLElement).style.boxShadow = "3px 3px 0 var(--border-color)";
            }}
          >
            <div
              className="w-11 h-11 flex items-center justify-center text-xl rounded-sm mb-4"
              style={{
                background: "var(--yellow)",
                border: "2px solid var(--border-color)",
              }}
            >
              {s.icon}
            </div>
            <h3
              className="font-bold mb-2"
              style={{ fontFamily: "'Caveat', cursive", fontSize: "1.3rem", color: "var(--text)" }}
            >
              {t(s.title)}
            </h3>
            <p className="text-sm leading-relaxed" style={{ color: "var(--text-muted)" }}>
              {t(s.desc)}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
