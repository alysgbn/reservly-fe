"use client";

import { Flame, ArrowRight } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useBlocksStore, useModalStore } from "@/lib/store";
import { shortDate } from "@/lib/format";
import { useEffect, useState } from "react";

export function QueueSection() {
  const blocks = useBlocksStore((s) => s.blocks);
  const open = useModalStore((s) => s.open);
  const [today, setToday] = useState("");
  useEffect(() => setToday(shortDate(new Date())), []);

  const queueBlocks = blocks.filter((b) => b.reason === "Queuing");

  if (queueBlocks.length === 0) return null;

  return (
    <section className="bg-[var(--color-card)] border-b border-[var(--color-line)] px-4 sm:px-6 lg:px-12 py-7 sm:py-10">
      <div className="max-w-[1120px] mx-auto">
        <div className="flex items-center gap-2 mb-1">
          <Flame className="h-4 w-4 text-[var(--color-accent)]" />
          <div className="font-mono-jet text-[10px] text-[var(--color-accent)] tracking-widest uppercase">
            Open for queuing
          </div>
        </div>
        <div className="text-[13px] text-[var(--color-ink3)] mb-4">
          High-demand slots — register your interest so we know to keep them open.
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
          <AnimatePresence mode="popLayout">
            {queueBlocks.map((b) => (
              <motion.div
                key={b.id}
                layout
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.25 }}
                className="relative overflow-hidden bg-[var(--color-bg)] border-[1.5px] border-[var(--color-accent)] rounded-xl px-5 py-4.5 transition-all hover:shadow-[0_4px_16px_rgb(0_200_83_/_0.12)] hover:-translate-y-0.5"
              >
                <div
                  className="absolute top-0 right-0 w-20 h-20 opacity-50 pointer-events-none rounded-bl-[80px]"
                  style={{ background: "var(--color-accent-dim)" }}
                />
                <div className="font-mono-jet text-[9px] font-bold text-black bg-[var(--color-accent)] px-2 py-0.5 rounded inline-block tracking-wider uppercase mb-2.5">
                  🔥 Queuing open
                </div>
                <div className="font-display font-bold text-[15px] text-[var(--color-ink)] mb-1 tracking-tight">
                  {b.court} — {b.label}
                </div>
                <div className="text-[11px] text-[var(--color-ink3)] mb-3 leading-relaxed">
                  <strong className="text-[var(--color-ink)]">{today}</strong> · High-demand slot · Register to secure your spot
                </div>
                <div className="flex items-center gap-4 mb-3.5">
                  <div>
                    <div className="font-mono-jet text-xl font-bold text-[var(--color-accent)]">
                      {b.registrations.length}
                    </div>
                    <div className="text-[10px] text-[var(--color-ink4)]">Registered</div>
                  </div>
                </div>
                <button
                  onClick={() => open("register", b.id)}
                  className="w-full py-2.5 bg-[var(--color-accent)] text-black border-none rounded-lg text-[13px] font-bold cursor-pointer transition-all hover:bg-[var(--color-accent-hover)] hover:shadow-[0_4px_12px_rgb(0_200_83_/_0.25)] inline-flex items-center justify-center gap-1.5"
                >
                  Register interest <ArrowRight className="h-3.5 w-3.5" />
                </button>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
