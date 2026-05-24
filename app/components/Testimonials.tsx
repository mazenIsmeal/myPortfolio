"use client";

import { useTranslations } from "next-intl";

const testimonials = [
  {
    stars: 5,
    text: "one",
    initials: "AK",
    name: "Ahmed Kamal",
    role: "Startup Founder",
  },
  {
    stars: 5,
    text: "two",
    initials: "SM",
    name: "Sara Mohamed",
    role: "Product Designer",
  },
  {
    stars: 5,
    text: "three",
    initials: "OT",
    name: "Omar Tarek",
    role: "Marketing Manager",
  },
];

export default function Testimonials() {
  const tr = useTranslations('testimonials');
  return (
    <section
      className="px-[5%] py-16"
      style={{
        borderTop: "2.5px solid var(--border-color)",
        background: "var(--card-bg)",
      }}
    >
      <div className="mb-8">
        <p
          className="flex items-center gap-2 text-sm mb-2"
          style={{ fontFamily: "'Caveat', cursive", color: "var(--text-muted)" }}
        >
          <span className="inline-block w-6 h-0.5" style={{ background: "var(--border-color)" }} />
          {tr('SocialProof')}
        </p>
        <h2
          className="font-bold"
          style={{ fontFamily: "'Caveat', cursive", fontSize: "clamp(2rem,4vw,2.8rem)", color: "var(--text)" }}
        >
          {tr('four')}<br />{tr('five')}
        </h2>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
        {testimonials.map((t) => (
          <div
            key={t.name}
            className="p-6 rounded-sm"
            style={{
              background: "var(--body-bg)",
              border: "2px solid var(--border-color)",
              boxShadow: "3px 3px 0 var(--border-color)",
            }}
          >
            <div className="text-base mb-3" style={{ color: "var(--yellow)", letterSpacing: "2px" }}>
              {"★".repeat(t.stars)}
            </div>
            <p className="text-sm leading-relaxed mb-4 italic" style={{ color: "var(--text)" }}>
              &ldquo;{tr(t.text)}&rdquo;
            </p>
            <div className="flex items-center gap-3">
              <div
                className="w-9 h-9 rounded-full flex items-center justify-center text-sm font-bold flex-shrink-0"
                style={{
                  background: "var(--yellow)",
                  border: "2px solid var(--border-color)",
                  color: "var(--ink)",
                  fontFamily: "'Caveat', cursive",
                }}
              >
                {t.initials}
              </div>
              <div>
                <div className="text-sm font-medium" style={{ color: "var(--text)" }}>{t.name}</div>
                <div className="text-xs" style={{ color: "var(--text-muted)" }}>{t.role}</div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
