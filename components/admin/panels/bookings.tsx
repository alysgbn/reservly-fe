"use client";

import { useMemo, useState } from "react";
import { ArrowDown, ArrowUp, ArrowUpDown, Check, Clock, Plus, X } from "lucide-react";
import { useBookingsStore, useModalStore } from "@/lib/store";
import { Input, Select } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { fmtDate, fmtTime, fmtEndTime, timeAgo } from "@/lib/format";
import { cn } from "@/lib/cn";

type SortCol = "ref" | "customer" | "bookedat" | "playdate" | "amount" | "status";

const STATUS_STYLE: Record<string, string> = {
  Confirmed: "bg-emerald-500/10 text-emerald-700 dark:text-emerald-400",
  Pending: "bg-amber-500/10 text-amber-700 dark:text-amber-400",
  Cancelled: "bg-rose-500/10 text-rose-700 dark:text-rose-400",
};

const STATUS_ICON: Record<string, React.ReactNode> = {
  Confirmed: <Check className="h-2.5 w-2.5" />,
  Pending: <Clock className="h-2.5 w-2.5" />,
  Cancelled: <X className="h-2.5 w-2.5" />,
};

export function BookingsPanel() {
  const bookings = useBookingsStore((s) => s.bookings);
  const open = useModalStore((s) => s.open);

  const [search, setSearch] = useState("");
  const [courtF, setCourtF] = useState("");
  const [statusF, setStatusF] = useState("");
  const [sortCol, setSortCol] = useState<SortCol>("playdate");
  const [sortDir, setSortDir] = useState<"asc" | "desc">("asc");

  const rows = useMemo(() => {
    const filtered = bookings.filter((b) => {
      const s = search.toLowerCase();
      const ms = !s ||
        b.name.toLowerCase().includes(s) ||
        b.ref.toLowerCase().includes(s) ||
        b.phone.includes(s);
      const mc = !courtF || b.court === courtF;
      const mt = !statusF || b.status === statusF;
      return ms && mc && mt;
    });
    return [...filtered].sort((a, b) => {
      const dir = sortDir === "asc" ? 1 : -1;
      let av: string | number = "";
      let bv: string | number = "";
      switch (sortCol) {
        case "ref":
          av = a.ref; bv = b.ref; break;
        case "customer":
          av = a.name.toLowerCase(); bv = b.name.toLowerCase(); break;
        case "bookedat":
          av = a.bookedAtTs; bv = b.bookedAtTs; break;
        case "playdate":
          av = a.playdateTs; bv = b.playdateTs; break;
        case "amount":
          av = a.amount; bv = b.amount; break;
        case "status":
          av = a.status; bv = b.status; break;
      }
      if (av < bv) return -1 * dir;
      if (av > bv) return 1 * dir;
      return 0;
    });
  }, [bookings, search, courtF, statusF, sortCol, sortDir]);

  const toggleSort = (col: SortCol) => {
    if (sortCol === col) setSortDir((d) => (d === "asc" ? "desc" : "asc"));
    else {
      setSortCol(col);
      setSortDir(col === "bookedat" ? "desc" : "asc");
    }
  };

  const SortHead = ({ col, children }: { col: SortCol; children: React.ReactNode }) => {
    const active = sortCol === col;
    const Icon = !active ? ArrowUpDown : sortDir === "asc" ? ArrowUp : ArrowDown;
    return (
      <th
        onClick={() => toggleSort(col)}
        className={cn(
          "cursor-pointer select-none whitespace-nowrap text-left px-2 py-2 font-mono-jet text-[9px] font-medium uppercase tracking-wider border-b border-[var(--color-line)]",
          active ? "text-[var(--color-accent)]" : "text-[var(--color-ink4)] hover:text-[var(--color-accent)]"
        )}
      >
        <span className="inline-flex items-center gap-1">
          {children} <Icon className="h-3 w-3" />
        </span>
      </th>
    );
  };

  const now = Date.now();

  return (
    <>
      <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
        <div>
          <h1 className="font-display font-bold text-xl tracking-tight">All bookings</h1>
          <p className="text-xs text-[var(--color-ink3)] mt-0.5">Manage and track reservations</p>
        </div>
        <Button size="sm" onClick={() => open("walkin")}>
          <Plus className="h-3.5 w-3.5" /> Walk-in
        </Button>
      </div>
      <div
        className="bg-[var(--color-card)] rounded-xl border border-[var(--color-line)] p-5"
        style={{ boxShadow: "var(--shadow-soft)" }}
      >
        <div className="flex flex-wrap gap-2 mb-3.5">
          <Input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search name, ref, phone..."
            className="flex-1 min-w-[140px] h-8 text-xs"
          />
          <Select
            value={courtF}
            onChange={(e) => setCourtF(e.target.value)}
            className="w-auto h-8 text-xs"
          >
            <option value="">All courts</option>
            {["Court 1","Court 2","Court 3","Court 4","Court 5","Court 6"].map(c =>
              <option key={c}>{c}</option>
            )}
          </Select>
          <Select
            value={statusF}
            onChange={(e) => setStatusF(e.target.value)}
            className="w-auto h-8 text-xs"
          >
            <option value="">All statuses</option>
            <option>Confirmed</option>
            <option>Pending</option>
            <option>Cancelled</option>
          </Select>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full border-collapse text-xs">
            <thead>
              <tr>
                <SortHead col="ref">Ref</SortHead>
                <SortHead col="customer">Customer</SortHead>
                <SortHead col="bookedat">Booked at</SortHead>
                <SortHead col="playdate">Court time</SortHead>
                <th className="text-left px-2 py-2 font-mono-jet text-[9px] font-medium uppercase tracking-wider text-[var(--color-ink4)] border-b border-[var(--color-line)]">Dur</th>
                <SortHead col="amount">Amount</SortHead>
                <th className="text-left px-2 py-2 font-mono-jet text-[9px] font-medium uppercase tracking-wider text-[var(--color-ink4)] border-b border-[var(--color-line)]">Pay</th>
                <SortHead col="status">Status</SortHead>
              </tr>
            </thead>
            <tbody>
              {rows.map((b) => {
                const isPast = b.playdateTs < now && b.status !== "Cancelled";
                return (
                  <tr
                    key={b.ref}
                    className={cn(
                      "hover:bg-[var(--color-bg2)] transition-colors",
                      isPast && "opacity-55"
                    )}
                  >
                    <td className="px-2 py-2.5 font-mono-jet text-[11px] font-semibold text-[var(--color-accent)] whitespace-nowrap border-b border-[var(--color-line)]">
                      {b.ref}
                    </td>
                    <td className="px-2 py-2.5 border-b border-[var(--color-line)]">
                      <div className="font-semibold text-xs text-[var(--color-ink)]">{b.name}</div>
                      <div className="text-[10px] text-[var(--color-ink4)]">{b.phone}</div>
                    </td>
                    <td className="px-2 py-2.5 border-b border-[var(--color-line)]">
                      <div className="text-[11px] text-[var(--color-ink2)]">{timeAgo(b.bookedAtTs, now)}</div>
                      <div className="text-[10px] text-[var(--color-ink4)] mt-0.5">
                        {fmtDate(b.bookedAtTs)} · {fmtTime(b.bookedAtTs)}
                      </div>
                    </td>
                    <td className="px-2 py-2.5 border-b border-[var(--color-line)]">
                      <div className="text-xs font-semibold text-[var(--color-ink)]">
                        {fmtDate(b.playdateTs)}
                      </div>
                      <div className="font-mono-jet text-[11px] text-[var(--color-accent)] mt-0.5">
                        {fmtTime(b.playdateTs)} – {fmtEndTime(b.playdateTs, b.dur)}
                      </div>
                      <div className="text-[10px] text-[var(--color-ink3)] mt-0.5">{b.court}</div>
                    </td>
                    <td className="px-2 py-2.5 whitespace-nowrap text-xs border-b border-[var(--color-line)]">
                      {b.dur}h
                    </td>
                    <td className="px-2 py-2.5 font-mono-jet font-semibold text-xs whitespace-nowrap border-b border-[var(--color-line)]">
                      ₱{b.amount.toLocaleString()}
                    </td>
                    <td className="px-2 py-2.5 whitespace-nowrap text-xs border-b border-[var(--color-line)]">
                      {b.pay}
                    </td>
                    <td className="px-2 py-2.5 whitespace-nowrap border-b border-[var(--color-line)]">
                      <span
                        className={cn(
                          "inline-flex items-center gap-1 text-[10px] font-bold px-2 py-0.5 rounded-full tracking-wide",
                          STATUS_STYLE[b.status]
                        )}
                      >
                        {STATUS_ICON[b.status]} {b.status}
                      </span>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
        {rows.length === 0 && (
          <div className="text-center py-7 text-[var(--color-ink4)] text-xs">No results.</div>
        )}
        <div className="flex items-center justify-between mt-3 text-[11px] text-[var(--color-ink4)]">
          <span>{rows.length === 0 ? "No results" : `${rows.length} of ${bookings.length}`}</span>
          <span className="font-mono-jet text-[9px] tracking-wider">CLICK HEADER TO SORT</span>
        </div>
      </div>
    </>
  );
}
