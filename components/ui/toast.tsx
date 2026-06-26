"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useToastStore } from "@/lib/store";

export function Toast() {
  const message = useToastStore((s) => s.message);
  return (
    <AnimatePresence>
      {message && (
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 16 }}
          transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
          className="fixed bottom-6 left-1/2 -translate-x-1/2 z-[1100] bg-[var(--color-ink)] text-[var(--color-bg)] px-5 py-2.5 rounded-lg text-[13px] font-semibold whitespace-nowrap pointer-events-none shadow-[0_8px_28px_rgb(0_0_0_/_0.25)]"
        >
          {message}
        </motion.div>
      )}
    </AnimatePresence>
  );
}
