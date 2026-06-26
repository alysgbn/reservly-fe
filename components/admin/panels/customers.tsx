"use client";

import { PremiumLock } from "../premium-lock";
import { TOP_CUSTOMERS } from "@/lib/data";

export function CustomersPanel() {
  return (
    <div className="relative">
      <PremiumLock
        title="Customer Insights"
        desc="See your top regulars, how much they spend, their favorite courts, and visit frequency. Build loyalty and target your best players."
      />
      <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
        <div>
          <h1 className="font-display font-bold text-xl tracking-tight">Customers</h1>
          <p className="text-xs text-[var(--color-ink3)] mt-0.5">Regulars and booking history</p>
        </div>
      </div>
      <div
        className="bg-[var(--color-card)] rounded-xl border border-[var(--color-line)] p-5"
        style={{ boxShadow: "var(--shadow-soft)" }}
      >
        <div className="font-display font-bold text-[13px] mb-3.5 tracking-tight">
          Top this month
        </div>
        <table className="w-full border-collapse text-xs">
          <thead>
            <tr>
              {["Customer", "Bookings", "Spent", "Fav court", "Last"].map((h) => (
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
            {TOP_CUSTOMERS.map((c) => (
              <tr key={c.name} className="hover:bg-[var(--color-bg2)]">
                <td className="px-2 py-2.5 border-b border-[var(--color-line)]">
                  <div className="font-semibold text-xs text-[var(--color-ink)]">{c.name}</div>
                  <div className="text-[10px] text-[var(--color-ink4)]">{c.phone}</div>
                </td>
                <td className="px-2 py-2.5 border-b border-[var(--color-line)]">{c.bookings}</td>
                <td className="px-2 py-2.5 font-mono-jet font-semibold text-[var(--color-accent)] border-b border-[var(--color-line)]">
                  ₱{c.spent.toLocaleString()}
                </td>
                <td className="px-2 py-2.5 border-b border-[var(--color-line)]">{c.favCourt}</td>
                <td className="px-2 py-2.5 border-b border-[var(--color-line)]">{c.last}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
