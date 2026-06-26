"use client";

import { motion } from "framer-motion";

const STATS = [
  { icon: "🏸", num: "1,247", label: "Bookings this month" },
  { icon: "⭐", num: "4.8/5", label: "Average player rating" },
  { icon: "👥", num: "340+", label: "Regular players" },
  { icon: "⏱", num: "<30s", label: "Average booking time" },
];

export function ProofBar() {
  return (
    <section
      className="bg-[var(--color-card)] border-b border-[var(--color-line)] px-4 sm:px-6 lg:px-12"
      style={{ borderTop: "3px solid var(--color-accent)" }}
    >
      <div className="max-w-[1120px] mx-auto py-4 flex flex-wrap items-center justify-between gap-3.5">
        {STATS.map((s, i) => (
          <motion.div
            key={s.label}
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.4, delay: i * 0.05 }}
            className="flex items-center gap-2.5"
          >
            <div className="w-10 h-10 rounded-xl bg-[var(--color-accent-dim)] flex items-center justify-center text-base flex-shrink-0">
              {s.icon}
            </div>
            <div>
              <div className="font-mono-jet text-lg font-bold text-[var(--color-ink)] leading-none">
                {s.num}
              </div>
              <div className="text-[10px] text-[var(--color-ink4)] mt-0.5">{s.label}</div>
            </div>
            {i < STATS.length - 1 && (
              <div className="hidden lg:block w-px h-8 bg-[var(--color-line)] ml-7" />
            )}
          </motion.div>
        ))}
      </div>
    </section>
  );
}
