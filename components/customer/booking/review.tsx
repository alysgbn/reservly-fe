"use client";

import { useBookingStore } from "@/lib/store";
import { TIMES } from "@/lib/data";
import { bookingFee } from "@/lib/pricing";
import { longDate } from "@/lib/format";

export function Review() {
  const draft = useBookingStore();

  const slot = draft.time ? TIMES.find((t) => t.t === draft.time) : null;
  const price = slot?.base ?? 200;
  const total = price * draft.duration;
  const fee = bookingFee(total);
  const grand = total + fee;
  const ds = draft.date ? longDate(new Date(draft.date)) : "—";

  const fields: Array<[string, string]> = [
    ["Name", `${draft.fname || "—"} ${draft.lname || ""}`.trim()],
    ["Phone", draft.phone || "—"],
    ["Email", draft.email || "—"],
    ["Date", ds],
    ["Time", `${draft.time || "—"} · ${draft.duration}hr${draft.duration > 1 ? "s" : ""}`],
    ["Court", draft.court],
    ["Payment", draft.pay],
  ];

  return (
    <>
      <div className="bg-[var(--color-accent-dim)] rounded-lg p-3.5 mb-4">
        <div className="font-mono-jet text-[9px] font-medium text-[var(--color-accent)] mb-2 tracking-wider uppercase">
          Booking details
        </div>
        <div className="text-xs text-[var(--color-ink2)] grid gap-1.5">
          {fields.map(([k, v]) => (
            <div key={k}>
              <b className="text-[var(--color-ink)]">{k}:</b> {v}
            </div>
          ))}
        </div>
      </div>
      <div className="flex justify-between text-base font-bold text-[var(--color-accent)]">
        <span>Total</span>
        <span className="font-mono-jet">₱{grand.toLocaleString()}</span>
      </div>
    </>
  );
}
