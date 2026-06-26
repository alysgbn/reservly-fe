"use client";

import { useBookingStore } from "@/lib/store";
import { TIMES } from "@/lib/data";
import { bookingFee } from "@/lib/pricing";
import { shortDate } from "@/lib/format";

export function SummaryCard() {
  const draft = useBookingStore();

  if (!draft.date && !draft.time) {
    return (
      <div className="bg-[var(--color-card)] border border-[var(--color-line)] rounded-2xl p-6 sticky top-20" style={{ boxShadow: "var(--shadow-card)" }}>
        <div className="font-display font-bold text-sm mb-4 tracking-tight">Summary</div>
        <div className="text-center py-5 text-[var(--color-ink4)] text-xs">
          Select a date and time.
        </div>
      </div>
    );
  }

  const slot = draft.time ? TIMES.find((t) => t.t === draft.time) : null;
  const price = slot?.base ?? 200;
  const total = price * draft.duration;
  const fee = bookingFee(total);
  const grand = total + fee;
  const ds = draft.date ? shortDate(new Date(draft.date)) : "—";

  const Line = ({ label, value }: { label: string; value: React.ReactNode }) => (
    <div className="flex justify-between text-xs py-1.5 border-b border-[var(--color-line)] text-[var(--color-ink3)]">
      <span>{label}</span>
      <strong className="text-[var(--color-ink)] font-semibold">{value}</strong>
    </div>
  );

  return (
    <div className="bg-[var(--color-card)] border border-[var(--color-line)] rounded-2xl p-6 sticky top-20" style={{ boxShadow: "var(--shadow-card)" }}>
      <div className="font-display font-bold text-sm mb-4 tracking-tight">Summary</div>
      <Line label="Date" value={ds} />
      <Line label="Time" value={draft.time || "—"} />
      <Line label="Court" value={draft.court} />
      <Line label="Duration" value={`${draft.duration} hr${draft.duration > 1 ? "s" : ""}`} />
      <Line label="Rate" value={`₱${price}/hr`} />
      <Line label="Subtotal" value={`₱${total.toLocaleString()}`} />
      <Line label="Fee" value={`₱${fee}`} />
      <div className="flex justify-between text-sm font-bold pt-3 border-t-2 border-[var(--color-line)] mt-1.5">
        <span>Total</span>
        <span className="text-[var(--color-accent)] font-mono-jet text-lg">
          ₱{grand.toLocaleString()}
        </span>
      </div>
    </div>
  );
}
