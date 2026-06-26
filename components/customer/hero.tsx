"use client";

import { motion } from "framer-motion";
import { ArrowRight, Heart, Lock, Smartphone, Zap } from "lucide-react";
import { useEffect, useState } from "react";
import { shortDate } from "@/lib/format";

const SLOTS = [
  { time: "06:00", meta: "Court 1 · 2", price: "₱200/hr", state: "open", badge: "Open" },
  { time: "08:00", meta: "Court 3 · 4", price: "₱200/hr", state: "few", badge: "1 left" },
  { time: "10:00", meta: "All courts", price: "₱200/hr", state: "full", badge: "Full" },
  { time: "14:00", meta: "Court 1 · 3 · 5", price: "₱200/hr", state: "open", badge: "Open" },
  { time: "16:00", meta: "Court 2 · 4", price: "₱250/hr", state: "open", badge: "Open" },
  { time: "18:00", meta: "Court 1 · 6", price: "₱250/hr", state: "few", badge: "2 left" },
] as const;

const STATE_COLORS = {
  open: {
    container: "bg-emerald-500/10 border-emerald-500/20",
    time: "text-emerald-200",
    price: "text-emerald-400",
    badge: "bg-emerald-500/15 text-emerald-400",
  },
  few: {
    container: "bg-amber-500/10 border-amber-500/20",
    time: "text-amber-200",
    price: "text-amber-400",
    badge: "bg-amber-500/15 text-amber-400",
  },
  full: {
    container: "bg-rose-500/10 border-rose-500/15 opacity-60",
    time: "text-rose-200",
    price: "text-rose-400",
    badge: "bg-rose-500/15 text-rose-400",
  },
} as const;

export function Hero() {
  const [today, setToday] = useState("");
  useEffect(() => setToday(shortDate(new Date())), []);

  return (
    <section className="relative overflow-hidden px-4 sm:px-6 lg:px-12 py-14 sm:py-20 lg:py-24"
      style={{
        background:
          "linear-gradient(160deg, #041a0a 0%, #0a0f0c 30%, #080c14 60%, #0a0a0a 100%)",
      }}
    >
      {/* Orbs */}
      <div className="absolute -top-[10%] -left-[5%] w-[500px] h-[500px] rounded-full blur-[80px] opacity-35 pointer-events-none"
        style={{ background: "radial-gradient(circle, rgba(0,200,83,.25), transparent 70%)" }}
      />
      <div className="absolute -bottom-[15%] -right-[5%] w-[400px] h-[400px] rounded-full blur-[80px] opacity-35 pointer-events-none"
        style={{ background: "radial-gradient(circle, rgba(0,100,200,.15), transparent 70%)" }}
      />
      <div className="absolute top-1/2 right-[30%] w-[300px] h-[300px] rounded-full blur-[80px] opacity-35 pointer-events-none"
        style={{ background: "radial-gradient(circle, rgba(0,200,83,.12), transparent 70%)" }}
      />

      {/* Faint court SVG */}
      <svg
        viewBox="0 0 300 500"
        className="absolute -right-[5%] top-1/2 -translate-y-1/2 w-[420px] h-[600px] opacity-[0.06] pointer-events-none hidden lg:block"
        fill="none"
      >
        <rect x="20" y="20" width="260" height="460" stroke="#fff" strokeWidth="2" rx="2" />
        <line x1="20" y1="250" x2="280" y2="250" stroke="#fff" strokeWidth="2" />
        <circle cx="150" cy="250" r="40" stroke="#fff" strokeWidth="2" />
        <rect x="60" y="20" width="180" height="80" stroke="#fff" strokeWidth="1.5" />
        <rect x="60" y="400" width="180" height="80" stroke="#fff" strokeWidth="1.5" />
      </svg>

      <div className="relative z-10 max-w-[1120px] mx-auto grid lg:grid-cols-[1fr_420px] gap-12 items-center">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
        >
          <div className="flex items-center gap-2 mb-5">
            <span className="w-6 h-px bg-[var(--color-accent)]" />
            <span className="font-mono-jet text-[11px] font-medium text-[var(--color-accent)] tracking-[0.08em] uppercase">
              Quezon City
            </span>
          </div>
          <h1 className="font-display font-bold leading-[0.95] tracking-[-0.045em] text-white text-[clamp(40px,5.5vw,72px)] mb-6">
            Book your<br />court.<br />
            <span className="text-[var(--color-accent)]">Play today.</span>
          </h1>
          <p className="text-white/45 text-[15px] leading-relaxed max-w-md mb-9">
            Reserve a badminton court in seconds. Pay with GCash, Maya, or card. No Messenger
            threads, no double-bookings.
          </p>
          <div className="flex flex-wrap gap-3 items-center">
            <a
              href="#book"
              className="bg-[var(--color-accent)] text-black px-7 py-3.5 rounded-lg text-[15px] font-bold inline-flex items-center gap-1.5 transition-all hover:bg-[var(--color-accent-hover)] hover:-translate-y-0.5 shadow-[0_4px_16px_rgb(0_200_83_/_0.3),inset_0_1px_0_rgb(255_255_255_/_0.2)]"
            >
              Book a court <ArrowRight className="h-4 w-4" />
            </a>
            <a
              href="#courts"
              style={{
                color: "#ffffff",
                border: "1px solid rgba(255,255,255,0.25)",
                background: "rgba(255,255,255,0.04)",
              }}
              className="text-[13px] font-medium px-5 py-3 rounded-md transition-colors hover:!bg-white/10"
            >
              See courts
            </a>
          </div>

          {/* metrics */}
          <div className="flex mt-12 pt-6 border-t border-white/10">
            {[
              { num: "6", label: "Courts" },
              { num: "₱200", label: "Per hour" },
              { num: "06–00", label: "Open daily" },
            ].map((m, i) => (
              <div
                key={m.label}
                className={`flex-1 pr-5 ${i < 2 ? "border-r border-white/10 mr-5" : ""}`}
              >
                <div className="font-mono-jet text-[22px] font-medium text-white tracking-tight">
                  {m.num}
                </div>
                <div className="text-[11px] text-white/30 mt-0.5">{m.label}</div>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Live availability widget */}
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
          className="relative"
        >
          {/* floating badges */}
          <div className="absolute -top-3 -right-3 z-10 bg-white/5 border border-white/10 backdrop-blur-md rounded-xl px-4 py-3 shadow-[0_4px_20px_rgb(0_0_0_/_0.3)] hidden sm:block">
            <div className="font-mono-jet text-lg font-bold text-white">1,200+</div>
            <div className="text-[9px] text-white/40 uppercase tracking-wide mt-0.5">
              Bookings / month
            </div>
          </div>
          <div className="absolute -bottom-3 right-4 z-10 bg-white/5 border border-white/10 backdrop-blur-md rounded-xl px-4 py-3 shadow-[0_4px_20px_rgb(0_0_0_/_0.3)] hidden sm:block">
            <div className="font-mono-jet text-lg font-bold text-white">4.8★</div>
            <div className="text-[9px] text-white/40 uppercase tracking-wide mt-0.5">
              Player rating
            </div>
          </div>

          <div className="bg-white/5 border border-white/10 backdrop-blur-md rounded-2xl p-5 shadow-[0_8px_32px_rgb(0_0_0_/_0.3),inset_0_1px_0_rgb(255_255_255_/_0.06)]">
            <div className="flex items-center justify-between mb-4 pb-3 border-b border-white/5">
              <div className="flex items-center gap-2 font-mono-jet text-[11px] text-white/35 tracking-wide uppercase">
                <span className="w-1.5 h-1.5 rounded-full bg-[var(--color-accent)] animate-blink" />
                Live availability
              </div>
              <div className="text-[11px] text-white/25 font-mono-jet">{today}</div>
            </div>
            <div className="grid grid-cols-2 gap-2">
              {SLOTS.map((slot) => {
                const c = STATE_COLORS[slot.state];
                return (
                  <div
                    key={slot.time}
                    className={`${c.container} rounded-lg px-3 py-2.5 border transition-transform hover:scale-[1.02]`}
                  >
                    <div className={`${c.time} font-mono-jet text-xs font-medium`}>
                      {slot.time}
                    </div>
                    <div className="text-[10px] text-white/50 mt-0.5">{slot.meta}</div>
                    <div className="flex items-center justify-between mt-1.5">
                      <span className={`${c.price} font-mono-jet text-[11px] font-medium`}>
                        {slot.price}
                      </span>
                      <span
                        className={`${c.badge} text-[9px] font-bold px-1.5 py-0.5 rounded-full tracking-wider uppercase`}
                      >
                        {slot.badge}
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </motion.div>
      </div>

      {/* Trust strip */}
      <div className="relative z-10 max-w-[1120px] mx-auto mt-10 pt-3.5 border-t border-white/5 flex flex-wrap items-center gap-7">
        {[
          { icon: Heart, label: "GCash & Maya" },
          { icon: Zap, label: "Instant confirm" },
          { icon: Lock, label: "PayMongo secured" },
          { icon: Smartphone, label: "SMS receipt" },
        ].map((t) => (
          <div
            key={t.label}
            className="font-mono-jet text-[10px] text-white/25 uppercase tracking-wider flex items-center gap-1.5"
          >
            <t.icon className="h-3 w-3" />
            {t.label}
          </div>
        ))}
      </div>
    </section>
  );
}
