"use client";

import { ArrowRight, Sparkles } from "lucide-react";

export function DemoBanner() {
  return (
    <div
      className="relative z-[60] w-full text-[13px]"
      style={{
        background:
          "linear-gradient(90deg, #041a0a 0%, #0a1a10 50%, #041a0a 100%)",
        borderBottom: "1px solid rgba(0, 200, 83, 0.18)",
      }}
    >
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-12 py-2.5 flex flex-wrap items-center justify-center sm:justify-between gap-3">
        <div className="flex items-center gap-2.5 flex-wrap justify-center sm:justify-start">
          <span
            className="font-mono-jet text-[10px] font-bold tracking-[0.08em] uppercase px-2 py-0.5 rounded inline-flex items-center gap-1"
            style={{ background: "#00C853", color: "#000" }}
          >
            <Sparkles className="h-3 w-3" /> Live demo
          </span>
          <span
            className="text-[12px] sm:text-[13px] leading-tight"
            style={{ color: "rgba(255,255,255,0.85)" }}
          >
            This is what your venue&rsquo;s booking site looks like, powered by{" "}
            <strong style={{ color: "#fff" }}>Reservly</strong>.
          </span>
        </div>
        <a
          href="#"
          className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-md text-[12px] font-bold transition-all hover:-translate-y-px"
          style={{
            background: "#00C853",
            color: "#000",
            boxShadow:
              "0 2px 10px rgba(0,200,83,0.35), inset 0 1px 0 rgba(255,255,255,0.25)",
          }}
        >
          Start free trial <ArrowRight className="h-3.5 w-3.5" />
        </a>
      </div>
    </div>
  );
}
