"use client";

import { useState } from "react";
import { projects } from "../data/projects";
import { useTranslations } from "next-intl";

const ITEMS_PER_PAGE = 6;

export default function Portfolio() {
  const [page, setPage] = useState(1);
  const totalPages = Math.ceil(projects.length / ITEMS_PER_PAGE);
  const start = (page - 1) * ITEMS_PER_PAGE;
  const visible = projects.slice(start, start + ITEMS_PER_PAGE);

  const t = useTranslations('Portfolio');

  return (
    <section
      id="portfolio"
      className="px-[5%] py-16"
      style={{ borderTop: "2.5px solid var(--border-color)" }}
    >
      {/* Header */}
      <div className="mb-10">
        <p
          className="flex items-center gap-2 text-sm mb-2"
          style={{ fontFamily: "'Caveat', cursive", color: "var(--text-muted)" }}
        >
          <span className="inline-block w-6 h-0.5" style={{ background: "var(--border-color)" }} />
          {t("work")}
        </p>
        <h2
          className="font-bold"
          style={{ fontFamily: "'Caveat', cursive", fontSize: "clamp(2rem,4vw,2.8rem)", color: "var(--text)" }}
        >
          {t("pro")}
        </h2>
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 mb-10">
        {visible.map((p) => (
          <div
            key={p.id}
            className="rounded-md overflow-hidden"
            style={{
              background: "var(--card-bg)",
              border: "2.5px solid var(--border-color)",
              boxShadow: "5px 5px 0 var(--border-color)",
              transition: "transform 0.2s, box-shadow 0.2s",
            }}
            onMouseEnter={(e) => {
              (e.currentTarget as HTMLElement).style.transform = "translate(-4px,-4px)";
              (e.currentTarget as HTMLElement).style.boxShadow = "9px 9px 0 var(--border-color)";
            }}
            onMouseLeave={(e) => {
              (e.currentTarget as HTMLElement).style.transform = "translate(0,0)";
              (e.currentTarget as HTMLElement).style.boxShadow = "5px 5px 0 var(--border-color)";
            }}
          >
            {/* Thumbnail */}
            <div
              className="h-40 flex flex-col items-center justify-center"
              style={{
                background: p.color,
                borderBottom: "2px solid var(--border-color)",
              }}
            >
              <span style={{ fontSize: "3rem" }}>{p.icon}</span>
              <span className="text-sm font-semibold mt-1" style={{ color: "#1a1a18" }}>
                {p.title.split("—")[0].trim()}
              </span>
            </div>

            {/* Body */}
            <div className="p-5">
              <h3
                className="font-bold mb-2"
                style={{ fontFamily: "'Caveat', cursive", fontSize: "1.2rem", color: "var(--text)" }}
              >
                {p.title}
              </h3>
              <p className="text-xs leading-relaxed mb-4" style={{ color: "var(--text-muted)" }}>
                {p.description}
              </p>

              {/* Tags */}
              <div className="flex flex-wrap gap-1.5 mb-4">
                {p.tags.map((t) => (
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

              {/* Link */}
              <a
                href={p.link}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-medium px-3 py-2 rounded-sm"
                style={{
                  color: "var(--text)",
                  border: "2px solid var(--border-color)",
                  boxShadow: "2px 2px 0 var(--border-color)",
                  textDecoration: "none",
                  transition: "transform 0.15s, box-shadow 0.15s",
                }}
                onMouseEnter={(e) => {
                  (e.currentTarget as HTMLElement).style.transform = "translate(-1px,-1px)";
                  (e.currentTarget as HTMLElement).style.boxShadow = "4px 4px 0 var(--border-color)";
                }}
                onMouseLeave={(e) => {
                  (e.currentTarget as HTMLElement).style.transform = "translate(0,0)";
                  (e.currentTarget as HTMLElement).style.boxShadow = "2px 2px 0 var(--border-color)";
                }}
              >
                Live Preview →
              </a>
            </div>
          </div>
        ))}
      </div>

      {/* Pagination */}
      <div className="flex items-center justify-center gap-3 mt-4">
        {/* Prev */}
        <button
          onClick={() => setPage((p) => Math.max(1, p - 1))}
          disabled={page === 1}
          className="px-4 py-2 rounded-sm text-sm font-medium"
          style={{
            background: page === 1 ? "transparent" : "var(--card-bg)",
            border: "2px solid var(--border-color)",
            boxShadow: page === 1 ? "none" : "3px 3px 0 var(--border-color)",
            color: page === 1 ? "var(--text-muted)" : "var(--text)",
            opacity: page === 1 ? 0.4 : 1,
            cursor: page === 1 ? "not-allowed" : "pointer",
            transition: "transform 0.15s, box-shadow 0.15s",
          }}
        >
          ← Prev
        </button>

        {/* Page numbers */}
        {Array.from({ length: totalPages }, (_, i) => i + 1).map((num) => (
          <button
            key={num}
            onClick={() => setPage(num)}
            className="w-10 h-10 rounded-sm text-sm font-bold"
            style={{
              background: num === page ? "var(--yellow)" : "var(--card-bg)",
              border: "2px solid var(--border-color)",
              boxShadow: num === page ? "3px 3px 0 var(--border-color)" : "2px 2px 0 var(--border-color)",
              color: num === page ? "var(--ink)" : "var(--text)",
              cursor: "pointer",
              fontFamily: "'Caveat', cursive",
              fontSize: "1.1rem",
              transition: "transform 0.15s, box-shadow 0.15s",
              transform: num === page ? "translate(-1px,-1px)" : "translate(0,0)",
            }}
          >
            {num}
          </button>
        ))}

        {/* Next */}
        <button
          onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
          disabled={page === totalPages}
          className="px-4 py-2 rounded-sm text-sm font-medium"
          style={{
            background: page === totalPages ? "transparent" : "var(--card-bg)",
            border: "2px solid var(--border-color)",
            boxShadow: page === totalPages ? "none" : "3px 3px 0 var(--border-color)",
            color: page === totalPages ? "var(--text-muted)" : "var(--text)",
            opacity: page === totalPages ? 0.4 : 1,
            cursor: page === totalPages ? "not-allowed" : "pointer",
            transition: "transform 0.15s, box-shadow 0.15s",
          }}
        >
          Next →
        </button>
      </div>

      {/* Page info */}
      <p className="text-center mt-3 text-xs" style={{ color: "var(--text-muted)" }}>
        Showing {start + 1}–{Math.min(start + ITEMS_PER_PAGE, projects.length)} of {projects.length} projects
      </p>
    </section>
  );
}
