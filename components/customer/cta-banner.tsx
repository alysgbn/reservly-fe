"use client";

import { ArrowRight, Phone } from "lucide-react";

export function CtaBanner() {
  return (
    <section
      className="relative overflow-hidden px-4 sm:px-6 lg:px-12 py-10 sm:py-12 lg:py-14"
      style={{
        background:
          "linear-gradient(135deg, #041a0a 0%, #0a0f0c 40%, #080c14 100%)",
      }}
    >
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[300px] pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse, rgba(0,200,83,.12) 0%, transparent 70%)",
        }}
      />
      <div className="absolute top-0 left-0 right-0 h-px opacity-40"
        style={{
          background: "linear-gradient(90deg, transparent, var(--color-accent), transparent)",
        }}
      />
      <div className="relative z-10 max-w-[1120px] mx-auto flex flex-col lg:flex-row items-center justify-between gap-6 text-center lg:text-left">
        <div>
          <h2 className="font-display font-bold text-2xl sm:text-3xl tracking-tight text-white mb-1.5">
            Ready to play?
          </h2>
          <p className="text-white/40 text-sm">
            Book your court in under 30 seconds. No app download needed.
          </p>
        </div>
        <div className="flex flex-wrap gap-2.5 items-center justify-center">
          <a
            href="#book"
            className="bg-[var(--color-accent)] text-black px-8 py-3.5 rounded-lg text-[15px] font-bold inline-flex items-center gap-1.5 transition-all hover:bg-[var(--color-accent-hover)] hover:-translate-y-0.5"
          >
            Book a court now <ArrowRight className="h-4 w-4" />
          </a>
          <a
            href="tel:0917XXXXXXX"
            style={{
              color: "#ffffff",
              border: "1px solid rgba(255,255,255,0.25)",
              background: "rgba(255,255,255,0.04)",
            }}
            className="text-sm px-5 py-3.5 rounded-lg inline-flex items-center gap-1.5 font-mono-jet transition-colors hover:!bg-white/10"
          >
            <Phone className="h-4 w-4" /> 0917-XXX-XXXX
          </a>
        </div>
      </div>
    </section>
  );
}
