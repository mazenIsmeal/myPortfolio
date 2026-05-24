"use client";

import { useTranslations } from "next-intl";

export default function Stats() {
  const items = [
    { num: "30+", label: "Projects Completed" },
    { num: "100%", label: "Client Satisfaction", yellow: true },
    { num: "6+", label: "Technologies Mastered" },
  ];

  const t = useTranslations('items');
  

  return (
    <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 px-[5%] pb-16">
      {items.map((item) => (
        <div
          key={item.label}
          className="p-6 rounded-sm"
          style={{
            background: item.yellow ? "var(--yellow)" : "var(--card-bg)",
            border: "2.5px solid var(--border-color)",
            boxShadow: "4px 4px 0 var(--border-color)",
          }}
        >
          <div
            className="font-bold leading-none mb-1"
            style={{
              fontFamily: "'Caveat', cursive",
              fontSize: "2.8rem",
              color: item.yellow ? "var(--ink)" : "var(--text)",
            }}
          >
            {item.num}
          </div>
          <div
            className="text-sm"
            style={{ color: item.yellow ? "var(--ink)" : "var(--text-muted)" }}
          >
            {t(item.label)}
          </div>
        </div>
      ))}
    </div>
  );
}
