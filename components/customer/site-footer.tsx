import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

export function SiteFooter() {
  return (
    <footer
      className="relative bg-[var(--color-card)] border-t border-[var(--color-line)] px-4 sm:px-6 lg:px-12 py-8"
    >
      <div
        className="absolute top-0 left-1/2 -translate-x-1/2 w-[120px] h-[3px] bg-[var(--color-accent)] rounded-b-[3px]"
      />
      <div className="max-w-[1120px] mx-auto flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <span className="font-display font-bold text-sm tracking-tight text-[var(--color-ink)]">
            SmashPoint
          </span>
          <span className="text-xs text-[var(--color-ink3)]">
            123 Katipunan Ave, Quezon City · 0917-XXX-XXXX
          </span>
        </div>
        <div className="flex items-center gap-5 flex-wrap">
          <div className="flex gap-4">
            <a
              href="#"
              className="text-xs text-[var(--color-ink4)] hover:text-[var(--color-ink)] transition-colors"
            >
              Facebook
            </a>
            <a
              href="#"
              className="text-xs text-[var(--color-ink4)] hover:text-[var(--color-ink)] transition-colors"
            >
              Instagram
            </a>
          </div>
          <Link
            href="#"
            className="group inline-flex items-center gap-1.5 text-[11px] text-[var(--color-ink3)] hover:text-[var(--color-accent)] transition-colors"
          >
            <span className="font-mono-jet tracking-wider uppercase text-[10px]">
              Powered by
            </span>
            <span className="font-display font-bold text-[12px]">Reservly</span>
            <ArrowUpRight className="h-3 w-3 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </Link>
        </div>
      </div>
    </footer>
  );
}
