"use client";

import { Dialog, DialogContent } from "@/components/ui/dialog";
import { useModalStore } from "@/lib/store";

const DETAILS = [
  { label: "Date", value: "Every Saturday" },
  { label: "Time", value: "8 AM – 5 PM" },
  { label: "Courts", value: "3, 4, 5, 6" },
  { label: "Fee", value: "₱300/team" },
];

export function AnnouncementModal() {
  const active = useModalStore((s) => s.active);
  const close = useModalStore((s) => s.close);
  const open = active === "announcement";

  return (
    <Dialog open={open} onOpenChange={(o) => !o && close()}>
      <DialogContent open={open} showCloseButton={false} className="max-w-[480px] p-0 overflow-hidden">
        <div
          className="aspect-[4/3] flex flex-col items-center justify-center text-center px-8 py-9 relative overflow-hidden"
          style={{ background: "linear-gradient(135deg, #003d1a, #00200e)" }}
        >
          <div
            className="absolute -top-8 -right-8 w-[200px] h-[200px] pointer-events-none"
            style={{ background: "radial-gradient(circle, rgba(0,200,83,.2), transparent 70%)" }}
          />
          <div
            className="absolute -bottom-8 -left-8 w-[180px] h-[180px] pointer-events-none"
            style={{ background: "radial-gradient(circle, rgba(0,100,200,.1), transparent 70%)" }}
          />
          <div className="font-mono-jet text-[10px] font-bold text-black bg-[var(--color-accent)] px-3 py-1 rounded tracking-wider uppercase mb-4 relative z-10">
            📢 Announcement
          </div>
          <div className="font-display text-2xl sm:text-3xl font-bold text-white leading-tight tracking-tight mb-2.5 relative z-10">
            Weekend <span className="text-[var(--color-accent)]">Tournament</span> Series
          </div>
          <div className="text-sm text-white/50 leading-relaxed max-w-xs relative z-10">
            3v3 doubles tournament every Saturday in July. Open to all skill levels. Prizes and free refreshments!
          </div>
        </div>
        <div className="px-6 py-5">
          <div className="grid grid-cols-2 gap-2.5 mb-4">
            {DETAILS.map((d) => (
              <div
                key={d.label}
                className="bg-[var(--color-bg2)] rounded-md p-3 border border-[var(--color-line)]"
              >
                <div className="text-[10px] text-[var(--color-ink4)] mb-0.5">{d.label}</div>
                <div className="font-mono-jet text-sm font-bold text-[var(--color-ink)]">
                  {d.value}
                </div>
              </div>
            ))}
          </div>
          <button
            onClick={close}
            className="w-full py-3 bg-[var(--color-accent)] text-black rounded-lg text-sm font-bold cursor-pointer transition-all hover:bg-[var(--color-accent-hover)]"
          >
            Book a court →
          </button>
          <button
            onClick={close}
            className="w-full py-2.5 mt-2 text-[var(--color-ink4)] text-xs cursor-pointer transition-colors hover:text-[var(--color-ink)]"
          >
            Dismiss
          </button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
