"use client";

import { motion } from "framer-motion";
import { Lock, Play } from "lucide-react";
import { Button } from "@/components/ui/button";
import { usePremiumStore, useToastStore } from "@/lib/store";

interface Props {
  title: string;
  desc: string;
}

export function PremiumLock({ title, desc }: Props) {
  const unlocked = usePremiumStore((s) => s.unlocked);
  const unlock = usePremiumStore((s) => s.unlock);
  const showToast = useToastStore((s) => s.show);

  if (unlocked) return null;

  return (
    <motion.div
      initial={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.4 }}
      className="absolute inset-0 z-10 flex items-center justify-center backdrop-blur-[1px]"
      style={{ background: "color-mix(in srgb, var(--color-bg) 85%, transparent)" }}
    >
      <div
        className="bg-[var(--color-card)] border border-[var(--color-line)] rounded-2xl p-8 text-center max-w-[360px] w-[90%]"
        style={{ boxShadow: "0 8px 32px rgb(0 0 0 / 0.1)" }}
      >
        <Lock className="h-9 w-9 mb-3 inline-block text-[var(--color-accent)]" />
        <div className="font-display font-bold text-base text-[var(--color-ink)] mb-1.5 tracking-tight">
          {title}
        </div>
        <div className="text-xs text-[var(--color-ink3)] leading-relaxed mb-4">{desc}</div>
        <div className="font-mono-jet text-[13px] text-[var(--color-ink4)] mb-4">
          Included with <strong className="text-[var(--color-accent)] text-base">Premium Plan</strong>
        </div>
        <Button
          onClick={() => {
            unlock();
            showToast("✅ Premium demo unlocked — explore all analytics");
          }}
        >
          <Play className="h-3.5 w-3.5 fill-current" />
          Try Premium Demo
        </Button>
      </div>
    </motion.div>
  );
}
