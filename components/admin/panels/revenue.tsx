"use client";

import { PremiumLock } from "../premium-lock";
import { REVENUE_MONTHLY } from "@/lib/data";

const KPI = [
  { label: "This month", value: "₱187k", sub: "↑ 22%", color: "var(--color-accent)" },
  { label: "Avg/day", value: "₱7,800", sub: "↑ ₱800", color: "var(--color-accent)" },
  { label: "GCash", value: "64%", sub: "Top method", color: "var(--color-ink3)" },
  { label: "Peak", value: "5–8pm", sub: "Full daily", color: "var(--color-ink3)" },
];

export function RevenuePanel() {
  return (
    <div className="relative">
      <PremiumLock
        title="Revenue Reports"
        desc="Monthly revenue breakdown, payment method analytics, average daily earnings, and peak hour identification."
      />
      <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
        <div>
          <h1 className="font-display font-bold text-xl tracking-tight">Revenue</h1>
          <p className="text-xs text-[var(--color-ink3)] mt-0.5">Earnings over time</p>
        </div>
      </div>
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 mb-5">
        {KPI.map((k) => (
          <div
            key={k.label}
            className="bg-[var(--color-card)] rounded-xl border border-[var(--color-line)] p-4 hover:border-[var(--color-accent)] transition-all"
            style={{ boxShadow: "var(--shadow-soft)" }}
          >
            <div className="text-[11px] text-[var(--color-ink3)] mb-1.5 font-medium">{k.label}</div>
            <div className="font-mono-jet text-2xl font-semibold text-[var(--color-ink)] leading-none tracking-tight">
              {k.value}
            </div>
            <div className="text-[10px] mt-1.5 font-semibold" style={{ color: k.color }}>
              {k.sub}
            </div>
          </div>
        ))}
      </div>
      <div
        className="bg-[var(--color-card)] rounded-xl border border-[var(--color-line)] p-5"
        style={{ boxShadow: "var(--shadow-soft)" }}
      >
        <div className="font-display font-bold text-[13px] mb-3.5 tracking-tight">
          Monthly breakdown
        </div>
        <div className="overflow-x-auto">
          <table className="w-full border-collapse text-xs">
            <thead>
              <tr>
                {["Month", "Bookings", "Revenue", "GCash", "Maya", "Card"].map((h) => (
                  <th
                    key={h}
                    className="text-left px-2 py-2 font-mono-jet text-[9px] font-medium uppercase tracking-wider text-[var(--color-ink4)] border-b border-[var(--color-line)]"
                  >
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {REVENUE_MONTHLY.map((r, i) => (
                <tr key={r.month} className="hover:bg-[var(--color-bg2)]">
                  <td className="px-2 py-2.5 border-b border-[var(--color-line)]">{r.month}</td>
                  <td className="px-2 py-2.5 border-b border-[var(--color-line)]">{r.bookings}</td>
                  <td
                    className="px-2 py-2.5 font-mono-jet font-semibold border-b border-[var(--color-line)]"
                    style={{ color: i === 0 ? "var(--color-accent)" : undefined }}
                  >
                    ₱{r.total.toLocaleString()}
                  </td>
                  <td className="px-2 py-2.5 border-b border-[var(--color-line)]">₱{r.gcash.toLocaleString()}</td>
                  <td className="px-2 py-2.5 border-b border-[var(--color-line)]">₱{r.maya.toLocaleString()}</td>
                  <td className="px-2 py-2.5 border-b border-[var(--color-line)]">₱{r.card.toLocaleString()}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
