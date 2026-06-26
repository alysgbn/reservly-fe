"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { COURT_CARDS } from "@/lib/data";
import { cn } from "@/lib/cn";

const VISUAL_BG = {
  v1: "linear-gradient(135deg,#002212 0%,#004d2a 50%,#001a0e 100%)",
  v2: "linear-gradient(135deg,#001030 0%,#003070 50%,#001a40 100%)",
  v3: "linear-gradient(135deg,#1a1200 0%,#4d3800 50%,#1a1000 100%)",
};

export function CourtsSection() {
  return (
    <section id="courts" className="px-4 sm:px-6 lg:px-12 py-10 sm:py-14 bg-[var(--color-bg)]">
      <div className="max-w-[1120px] mx-auto">
        <div className="font-mono-jet text-[10px] text-[var(--color-accent)] tracking-widest uppercase mb-2">
          Courts
        </div>
        <h2 className="font-display font-bold text-2xl sm:text-3xl lg:text-4xl tracking-tight text-[var(--color-ink)] mb-1.5">
          Pick your court
        </h2>
        <p className="text-[var(--color-ink3)] text-sm mb-7">
          Tournament-grade courts with pro lighting and ventilation.
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {COURT_CARDS.map((c, i) => (
            <motion.div
              key={c.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.45, delay: i * 0.08, ease: [0.16, 1, 0.3, 1] }}
              className="group bg-[var(--color-card)] border border-[var(--color-line)] rounded-2xl overflow-hidden transition-all hover:border-[var(--color-accent)] hover:-translate-y-1 hover:shadow-[var(--shadow-lift)] hover:ring-1 hover:ring-[var(--color-accent)]"
              style={{ boxShadow: "var(--shadow-soft)" }}
            >
              <div
                className="h-[140px] relative flex items-center justify-center text-5xl overflow-hidden"
                style={{ background: VISUAL_BG[c.visual] }}
              >
                <div
                  className="absolute inset-0 pointer-events-none"
                  style={{
                    background:
                      "repeating-linear-gradient(90deg,rgba(255,255,255,.03) 0px,rgba(255,255,255,.03) 1px,transparent 1px,transparent 24px)",
                  }}
                />
                <span className="absolute top-3 left-3 font-mono-jet text-[9px] font-medium text-white/60 bg-black/40 px-2 py-0.5 rounded backdrop-blur uppercase tracking-wider">
                  {c.tier}
                </span>
                {c.popular && (
                  <span className="absolute top-3 right-3 font-mono-jet text-[9px] font-bold text-black bg-[var(--color-accent)] px-2.5 py-0.5 rounded tracking-wider uppercase">
                    Most booked
                  </span>
                )}
                🏸
              </div>
              <div className="p-4">
                <div className="flex items-center gap-1.5 mb-3 px-2.5 py-2 bg-[var(--color-bg2)] rounded-md border border-[var(--color-line)]">
                  <span
                    className={cn(
                      "w-1.5 h-1.5 rounded-full flex-shrink-0",
                      c.availability.dot === "green"
                        ? "bg-[var(--color-accent)]"
                        : "bg-[var(--color-warn)]"
                    )}
                  />
                  <span
                    className="text-[10px] text-[var(--color-ink3)] font-medium"
                    dangerouslySetInnerHTML={{
                      __html: c.availability.text
                        .replace(/\*\*(.+?)\*\*/g, '<strong style="color:var(--color-ink)">$1</strong>'),
                    }}
                  />
                </div>
                <div className="font-display font-semibold text-[15px] tracking-tight text-[var(--color-ink)] mb-0.5">
                  {c.name}
                </div>
                <div className="text-[11px] text-[var(--color-ink3)] mb-3">{c.meta}</div>
                <div className="flex flex-wrap gap-1 mb-3.5">
                  {c.tags.map((t) => (
                    <span
                      key={t}
                      className="text-[10px] px-2 py-0.5 rounded bg-[var(--color-bg2)] text-[var(--color-ink3)] border border-[var(--color-line)] font-medium"
                    >
                      {t}
                    </span>
                  ))}
                </div>
                <div className="flex items-center justify-between">
                  <div>
                    <div className="font-mono-jet text-base font-semibold text-[var(--color-accent)] tracking-tight">
                      ₱{c.price} <span className="text-[10px] text-[var(--color-ink4)] font-normal">/hr</span>
                    </div>
                    <div className="flex items-center gap-1 text-[11px] text-[var(--color-ink3)]">
                      <span className="text-amber-500 tracking-[1px]">
                        {"★".repeat(Math.floor(c.rating))}
                        {c.rating % 1 >= 0.5 ? "★" : "☆"}
                      </span>
                      {c.rating} ({c.reviews} reviews)
                    </div>
                  </div>
                  <Link
                    href="#book"
                    className="px-4 py-2 bg-[var(--color-accent)] text-black rounded-md text-[11px] font-bold transition-all hover:bg-[var(--color-accent-hover)] hover:-translate-y-px shadow-[0_2px_8px_rgb(0_200_83_/_0.25)]"
                  >
                    Book →
                  </Link>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
