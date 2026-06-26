"use client";

import { motion } from "framer-motion";
import { BadgeCheck } from "lucide-react";
import { TESTIMONIALS } from "@/lib/data";
import { cn } from "@/lib/cn";

const AVATAR_CLASSES = {
  a1: "bg-emerald-100 text-emerald-700 dark:bg-emerald-900/40 dark:text-emerald-400",
  a2: "bg-blue-100 text-blue-700 dark:bg-blue-900/40 dark:text-blue-400",
  a3: "bg-amber-100 text-amber-700 dark:bg-amber-900/40 dark:text-amber-400",
};

export function Testimonials() {
  return (
    <section
      id="reviews"
      className="relative px-4 sm:px-6 lg:px-12 py-10 sm:py-14"
      style={{ background: "linear-gradient(180deg, var(--color-bg2) 0%, var(--color-bg) 100%)" }}
    >
      <div
        className="absolute top-0 left-1/2 -translate-x-1/2 w-[200px] h-[200px] pointer-events-none opacity-60"
        style={{ background: "radial-gradient(circle, var(--color-accent-dim), transparent 70%)" }}
      />
      <div className="max-w-[1120px] mx-auto relative z-10">
        <div className="font-mono-jet text-[10px] text-[var(--color-accent)] tracking-widest uppercase mb-2">
          From players
        </div>
        <h2 className="font-display font-bold text-2xl sm:text-3xl lg:text-4xl tracking-tight mb-1.5">
          What regulars are saying
        </h2>
        <p className="text-[var(--color-ink3)] text-sm mb-6">
          Real feedback from players who book with us weekly.
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {TESTIMONIALS.map((t, i) => (
            <motion.div
              key={t.name}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.4, delay: i * 0.08 }}
              className="relative bg-[var(--color-card)] border border-[var(--color-line)] rounded-2xl p-6 transition-all hover:border-[var(--color-accent)] hover:-translate-y-0.5 hover:shadow-[0_12px_32px_rgb(0_0_0_/_0.06)]"
              style={{ boxShadow: "var(--shadow-soft)" }}
            >
              <div className="absolute top-4 right-4 text-amber-500 text-[10px] tracking-[1px]">
                {"★".repeat(t.stars)}
                {"☆".repeat(5 - t.stars)}
              </div>
              <div className="text-[13px] leading-relaxed text-[var(--color-ink2)] mb-4 italic">
                &ldquo;{t.quote}&rdquo;
              </div>
              <div className="flex items-center gap-2.5">
                <div
                  className={cn(
                    "w-9 h-9 rounded-full flex items-center justify-center text-[13px] font-bold flex-shrink-0",
                    AVATAR_CLASSES[t.avatarVariant]
                  )}
                >
                  {t.initials}
                </div>
                <div>
                  <div className="text-xs font-bold text-[var(--color-ink)] flex items-center gap-1">
                    {t.name}
                    <span className="inline-flex items-center gap-0.5 font-mono-jet text-[8px] text-[var(--color-accent)] tracking-wider uppercase ml-1 font-semibold">
                      <BadgeCheck className="h-3 w-3" />
                      Verified
                    </span>
                  </div>
                  <div className="text-[10px] text-[var(--color-ink4)]">{t.detail}</div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
