"use client";

import { useTranslations } from "next-intl";

const skills = [
  { name: "HTML5", color: "#E44D26" },
  { name: "CSS3", color: "#1572B6" },
  { name: "JavaScript", color: "#F7DF1E" },
  { name: "Bootstrap", color: "#7952B3" },
  { name: "React", color: "#61DAFB" },
  { name: "Tailwind CSS", color: "#06B6D4" },
  { name: "Next.js", color: "#000000" },
];

export default function Skills() {
    const t = useTranslations('skills');
  return (
    <section
      id="skills"
      className="px-[5%] py-16"
      style={{ borderTop: "2.5px solid var(--border-color)" }}
    >
      <div className="mb-8">
        <p
          className="flex items-center gap-2 text-sm mb-2"
          style={{ fontFamily: "'Caveat', cursive", color: "var(--text-muted)" }}
        >
          <span className="inline-block w-6 h-0.5" style={{ background: "var(--border-color)" }} />
          {t("tech")}
        </p>
        <h2
          className="font-bold"
          style={{ fontFamily: "'Caveat', cursive", fontSize: "clamp(2rem,4vw,2.8rem)", color: "var(--text)" }}
        >
          {t("tools")}
        </h2>
      </div>

      <div className="flex flex-wrap gap-4">
        {skills.map((s) => (
          <div
            key={s.name}
            className="flex items-center gap-2 px-5 py-2.5 rounded-sm text-sm font-medium"
            style={{
              background: "var(--card-bg)",
              border: "2px solid var(--border-color)",
              boxShadow: "3px 3px 0 var(--border-color)",
              color: "var(--text)",
              transition: "transform 0.15s, box-shadow 0.15s",
              cursor: "default",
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
            <span
              className="w-2.5 h-2.5 rounded-full"
              style={{
                background: s.color,
                border: "1.5px solid var(--border-color)",
                flexShrink: 0,
              }}
            />
            {s.name}
          </div>
        ))}
      </div>
    </section>
  );
}
