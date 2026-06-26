"use client";

import { AlertTriangle, Check } from "lucide-react";
import { COURTS } from "@/lib/data";
import { Button } from "@/components/ui/button";
import { useModalStore } from "@/lib/store";

export function CourtsPanel() {
  const open = useModalStore((s) => s.open);
  return (
    <>
      <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
        <div>
          <h1 className="font-display font-bold text-xl tracking-tight">Manage courts</h1>
          <p className="text-xs text-[var(--color-ink3)] mt-0.5">Pricing, availability, maintenance</p>
        </div>
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-3.5">
        {COURTS.slice(0, 4).map((c) => {
          const status = c.status === "active" ? "active" : "warn";
          return (
            <div
              key={c.id}
              className="bg-[var(--color-card)] rounded-xl border border-[var(--color-line)] p-5"
              style={{
                boxShadow: "var(--shadow-soft)",
                borderLeft: `3px solid ${
                  status === "warn" ? "var(--color-warn)" : "var(--color-accent)"
                }`,
              }}
            >
              <div className="font-display font-bold text-[13px] mb-3.5 tracking-tight">
                {c.name} — {c.floor}
              </div>
              <div className="grid grid-cols-2 gap-2 text-xs mb-3">
                <Info label="Off-peak" value={`₱${c.basePrice}/hr`} mono />
                <Info label="Peak" value={`₱${c.peakPrice}/hr`} mono />
                <Info label="Bookings" value={`${c.bookingsToday} slots`} />
                <Info
                  label="Status"
                  value={
                    <span
                      className="font-semibold flex items-center gap-1"
                      style={{
                        color: status === "warn" ? "var(--color-warn)" : "var(--color-accent)",
                      }}
                    >
                      {status === "warn" ? (
                        <>
                          <AlertTriangle className="h-3 w-3" /> Maint 12–2pm
                        </>
                      ) : (
                        <>
                          <Check className="h-3 w-3" /> Active
                        </>
                      )}
                    </span>
                  }
                />
              </div>
              <div className="flex gap-2">
                <Button size="sm" variant="soft">Edit pricing</Button>
                <Button size="sm" variant="outline" onClick={() => open("block-slot")}>
                  Block slots
                </Button>
              </div>
            </div>
          );
        })}
      </div>
    </>
  );
}

function Info({ label, value, mono }: { label: string; value: React.ReactNode; mono?: boolean }) {
  return (
    <div>
      <div className="text-[10px] text-[var(--color-ink4)] mb-0.5">{label}</div>
      <div className={`${mono ? "font-mono-jet" : ""} font-semibold text-xs`}>{value}</div>
    </div>
  );
}
