"use client";

import { useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useBookingStore } from "@/lib/store";
import { cn } from "@/lib/cn";

const MONTHS = [
  "January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December",
];
const DAYS = ["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"];

export function Calendar() {
  const [cursor, setCursor] = useState(() => {
    const d = new Date();
    return { m: d.getMonth(), y: d.getFullYear() };
  });
  const selected = useBookingStore((s) => s.date);
  const setDate = useBookingStore((s) => s.setDate);
  const setTime = useBookingStore((s) => s.setTime);

  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const first = new Date(cursor.y, cursor.m, 1).getDay();
  const total = new Date(cursor.y, cursor.m + 1, 0).getDate();

  const prev = () =>
    setCursor((c) => (c.m === 0 ? { m: 11, y: c.y - 1 } : { m: c.m - 1, y: c.y }));
  const next = () =>
    setCursor((c) => (c.m === 11 ? { m: 0, y: c.y + 1 } : { m: c.m + 1, y: c.y }));

  const handleSelect = (d: number) => {
    setDate(new Date(cursor.y, cursor.m, d));
    setTime(null);
  };

  const quickPick = (offsetDays: number) => {
    const d = new Date();
    d.setDate(d.getDate() + offsetDays);
    d.setHours(0, 0, 0, 0);
    setCursor({ m: d.getMonth(), y: d.getFullYear() });
    setDate(d);
    setTime(null);
  };

  const todayDay = new Date().getDay();
  const satOffset = (6 - todayDay + 7) % 7;
  const sunOffset = (7 - todayDay) % 7 || 7;

  const quickPicks = [
    { label: "Today", offset: 0 },
    { label: "Tomorrow", offset: 1 },
    ...(satOffset > 0 ? [{ label: "This Sat", offset: satOffset }] : []),
    { label: "This Sun", offset: sunOffset },
  ];

  return (
    <div>
      {/* Quick picks */}
      <div className="flex items-center gap-1.5 mb-4 flex-wrap">
        <span className="text-[10px] font-semibold text-[var(--color-ink4)] tracking-wider uppercase mr-0.5 shrink-0">
          Jump to:
        </span>
        {quickPicks.map(({ label, offset }) => (
          <button
            key={label}
            onClick={() => quickPick(offset)}
            className="px-2.5 py-1 rounded-md border border-[var(--color-line)] text-[10px] font-semibold text-[var(--color-ink3)] hover:border-[var(--color-accent)] hover:text-[var(--color-accent)] hover:bg-[var(--color-accent-dim)] transition-colors"
          >
            {label}
          </button>
        ))}
      </div>

      {/* Month navigator */}
      <div className="flex items-center justify-between mb-3 bg-[var(--color-bg2)] rounded-xl px-3 py-2.5">
        <button
          onClick={prev}
          className="w-7 h-7 rounded-lg flex items-center justify-center text-[var(--color-ink3)] hover:bg-[var(--color-card)] hover:text-[var(--color-accent)] transition-all"
        >
          <ChevronLeft className="h-4 w-4" />
        </button>
        <div className="text-center">
          <div className="font-display font-bold text-sm leading-tight">
            {MONTHS[cursor.m]}
          </div>
          <div className="font-mono-jet text-[9px] text-[var(--color-ink4)] tracking-wider">
            {cursor.y}
          </div>
        </div>
        <button
          onClick={next}
          className="w-7 h-7 rounded-lg flex items-center justify-center text-[var(--color-ink3)] hover:bg-[var(--color-card)] hover:text-[var(--color-accent)] transition-all"
        >
          <ChevronRight className="h-4 w-4" />
        </button>
      </div>

      {/* Grid */}
      <div className="grid grid-cols-7 gap-1">
        {DAYS.map((d) => (
          <div
            key={d}
            className="font-mono-jet text-[9px] font-medium text-center text-[var(--color-ink4)] py-1 tracking-wider uppercase"
          >
            {d}
          </div>
        ))}
        <div className="col-span-7 border-t border-[var(--color-line)] mb-0.5" />

        {Array.from({ length: first }).map((_, i) => (
          <div key={`e-${i}`} className="aspect-square" />
        ))}
        {Array.from({ length: total }).map((_, i) => {
          const day = i + 1;
          const dateTs = new Date(cursor.y, cursor.m, day).getTime();
          const td = new Date(dateTs);
          const isPast = td < today;
          const isSel = selected === dateTs;
          const isToday = td.toDateString() === new Date().toDateString();
          return (
            <button
              key={day}
              disabled={isPast}
              onClick={() => handleSelect(day)}
              className={cn(
                "aspect-square rounded-lg flex items-center justify-center text-xs font-medium border-[1.5px] transition-all",
                isPast
                  ? "border-transparent text-[var(--color-line)] cursor-not-allowed"
                  : "bg-[var(--color-bg)] border-transparent",
                !isPast && !isSel && "hover:bg-[var(--color-accent-dim)] hover:border-[var(--color-accent)] hover:text-[var(--color-accent)] cursor-pointer",
                isToday && !isSel && "border-[var(--color-accent)] text-[var(--color-accent)] font-bold",
                isSel && "bg-[var(--color-accent)] border-[var(--color-accent)] text-black font-bold"
              )}
            >
              {day}
            </button>
          );
        })}
      </div>

      {/* Legend */}
      <div className="flex items-center gap-4 mt-3 pt-3 border-t border-[var(--color-line)]">
        <div className="flex items-center gap-1.5">
          <div className="w-3.5 h-3.5 rounded-sm border-[1.5px] border-[var(--color-accent)]" />
          <span className="text-[9px] text-[var(--color-ink4)] font-mono-jet tracking-wide">Today</span>
        </div>
        <div className="flex items-center gap-1.5">
          <div className="w-3.5 h-3.5 rounded-sm bg-[var(--color-accent)]" />
          <span className="text-[9px] text-[var(--color-ink4)] font-mono-jet tracking-wide">Selected</span>
        </div>
        <div className="flex items-center gap-1.5 ml-auto">
          <div className="w-3.5 h-3.5 rounded-sm border border-[var(--color-line)]" style={{ opacity: 0.4 }} />
          <span className="text-[9px] text-[var(--color-ink4)] font-mono-jet tracking-wide">Past</span>
        </div>
      </div>
    </div>
  );
}
