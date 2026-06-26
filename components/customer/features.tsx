"use client";

import { motion } from "framer-motion";
import { Calendar as CalendarIcon, Clock, CreditCard, CheckCircle2 } from "lucide-react";

const FEATURES = [
  {
    icon: CalendarIcon,
    title: "Pick a date",
    desc: "Book up to 7 days ahead. See real-time availability per court before you commit.",
    stat: "7-day window",
  },
  {
    icon: Clock,
    title: "Choose your slot",
    desc: "Hourly time slots from 6AM to midnight. Peak and off-peak pricing shown upfront.",
    stat: "18 slots / day",
  },
  {
    icon: CreditCard,
    title: "Pay instantly",
    desc: "GCash, Maya, or card — no more sending screenshots. Payment is confirmed in seconds.",
    stat: "~5s checkout",
  },
  {
    icon: CheckCircle2,
    title: "You're confirmed",
    desc: "SMS and email receipt with a ref code. Show it at the desk — no back-and-forth needed.",
    stat: "0 effort",
  },
];

export function Features() {
  return (
    <section className="px-4 sm:px-6 lg:px-12 py-10 sm:py-14 bg-[var(--color-bg)]">
      <div className="max-w-[1120px] mx-auto mb-5 sm:mb-7">
        <div className="font-mono-jet text-[10px] text-[var(--color-accent)] tracking-widest uppercase mb-2">
          Why SmashPoint
        </div>
        <h2 className="font-display font-bold text-2xl sm:text-3xl lg:text-4xl tracking-tight">
          Booking should be easier than rallying
        </h2>
      </div>
      <div
        className="max-w-[1120px] mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 bg-[var(--color-card)] border border-[var(--color-line)] rounded-2xl overflow-hidden"
        style={{ boxShadow: "0 4px 24px rgb(0 0 0 / 0.04)" }}
      >
        {FEATURES.map((f, i) => (
          <motion.div
            key={f.title}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.4, delay: i * 0.08 }}
            className="group relative overflow-hidden px-6 py-8 border-r border-b sm:border-b-0 lg:border-b-0 last:border-r-0 border-[var(--color-line)]"
          >
            <div
              className="absolute -top-5 -right-5 w-20 h-20 rounded-full opacity-40 pointer-events-none"
              style={{ background: "var(--color-accent-dim)" }}
            />
            <div className="absolute bottom-0 left-0 right-0 h-[3px] bg-[var(--color-accent)] scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-300" />
            <f.icon className="h-7 w-7 mb-3.5 text-[var(--color-accent)]" />
            <div className="font-display font-bold text-[15px] text-[var(--color-ink)] mb-2 tracking-tight">
              {f.title}
            </div>
            <div className="text-xs text-[var(--color-ink3)] leading-relaxed">{f.desc}</div>
            <span className="block font-mono-jet text-xl font-bold text-[var(--color-accent)] mt-3.5 tracking-tight">
              {f.stat}
            </span>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
