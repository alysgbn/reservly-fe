"use client";

import { Flame } from "lucide-react";
import { useBookingStore, useBlocksStore, useModalStore } from "@/lib/store";
import { TIMES } from "@/lib/data";
import { deterministicBooked } from "@/lib/pricing";
import { cn } from "@/lib/cn";

const COURTS = ["Court 1", "Court 2", "Court 3", "Court 4", "Court 5", "Court 6"];

export function TimeGrid() {
  const court = useBookingStore((s) => s.court);
  const setCourt = useBookingStore((s) => s.setCourt);
  const time = useBookingStore((s) => s.time);
  const setTime = useBookingStore((s) => s.setTime);
  const date = useBookingStore((s) => s.date);
  const blocks = useBlocksStore((s) => s.blocks);
  const open = useModalStore((s) => s.open);

  const selectedDate = date ? new Date(date) : new Date();
  const day = selectedDate.getDate();
  const month = selectedDate.getMonth();

  return (
    <div>
      <div className="mb-4">
        <label className="text-xs font-semibold text-[var(--color-ink3)] block mb-2 tracking-wide">
          Court
        </label>
        <div className="flex gap-1.5 flex-wrap">
          {COURTS.map((c) => (
            <button
              key={c}
              onClick={() => {
                setCourt(c);
                setTime(null);
              }}
              className={cn(
                "px-3 py-1.5 rounded-md border-[1.5px] text-xs font-medium transition-all",
                court === c
                  ? "border-[var(--color-accent)] bg-[var(--color-accent-dim)] text-[var(--color-accent)] font-semibold"
                  : "border-[var(--color-line)] text-[var(--color-ink3)] hover:border-[var(--color-accent)] hover:text-[var(--color-accent)]"
              )}
            >
              {c}
            </button>
          ))}
        </div>
      </div>
      <div className="grid grid-cols-3 sm:grid-cols-3 gap-1.5">
        {TIMES.map((slot, i) => {
          const block = blocks.find(
            (b) => b.court === court && b.times.includes(slot.t)
          );

          if (block && block.reason === "Queuing") {
            return (
              <button
                key={slot.t}
                onClick={() => open("register", block.id)}
                className="rounded-lg p-2.5 text-center cursor-pointer border-[1.5px] border-[var(--color-accent)] bg-[var(--color-accent-dim)] hover:bg-[var(--color-accent)] group transition-all"
              >
                <div className="font-mono-jet text-[11px] font-medium text-[var(--color-ink)] group-hover:text-black flex items-center justify-center gap-1">
                  <Flame className="h-3 w-3" /> {slot.t}
                </div>
                <div className="text-[10px] text-[var(--color-ink4)] group-hover:text-black mt-0.5">
                  {block.registrations.length} registered
                </div>
                <div className="text-[9px] font-bold uppercase tracking-wider mt-0.5 text-[var(--color-accent)] group-hover:text-black">
                  Queue open
                </div>
              </button>
            );
          }

          if (block) {
            return (
              <button
                key={slot.t}
                disabled
                className="rounded-lg p-2.5 text-center border-[1.5px] border-dashed border-[var(--color-line)] bg-[var(--color-bg2)] opacity-40 cursor-not-allowed"
              >
                <div className="font-mono-jet text-[11px] line-through text-[var(--color-ink3)]">
                  {slot.t}
                </div>
                <div className="text-[10px] text-[var(--color-ink4)] mt-0.5">₱{slot.base}/hr</div>
                <div className="text-[9px] font-bold uppercase tracking-wider mt-0.5 text-[var(--color-danger)]">
                  Blocked
                </div>
              </button>
            );
          }

          const isBooked = deterministicBooked(i, day, month);
          if (isBooked) {
            return (
              <button
                key={slot.t}
                disabled
                className="rounded-lg p-2.5 text-center border-[1.5px] border-[var(--color-line)] bg-[var(--color-bg2)] opacity-35 cursor-not-allowed"
              >
                <div className="font-mono-jet text-[11px] font-medium text-[var(--color-ink)]">
                  {slot.t}
                </div>
                <div className="text-[10px] text-[var(--color-ink4)] mt-0.5">₱{slot.base}/hr</div>
                <div className="text-[9px] font-bold uppercase tracking-wider mt-0.5 text-[var(--color-danger)]">
                  Booked
                </div>
              </button>
            );
          }

          const selected = time === slot.t;
          return (
            <button
              key={slot.t}
              onClick={() => setTime(slot.t)}
              className={cn(
                "rounded-lg p-2.5 text-center border-[1.5px] cursor-pointer transition-all",
                selected
                  ? "border-[var(--color-accent)] bg-[var(--color-accent)]"
                  : "border-[var(--color-line)] hover:border-[var(--color-accent)] hover:bg-[var(--color-accent-dim)] group"
              )}
            >
              <div
                className={cn(
                  "font-mono-jet text-[11px] font-medium",
                  selected ? "text-black" : "text-[var(--color-ink)] group-hover:text-[var(--color-accent)]"
                )}
              >
                {slot.t}
              </div>
              <div
                className={cn(
                  "text-[10px] mt-0.5",
                  selected ? "text-black/70" : "text-[var(--color-ink4)]"
                )}
              >
                ₱{slot.base}/hr
              </div>
              <div
                className={cn(
                  "text-[9px] font-bold uppercase tracking-wider mt-0.5",
                  selected ? "text-black" : "text-[var(--color-accent)]"
                )}
              >
                {selected ? "Selected" : "Open"}
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}
