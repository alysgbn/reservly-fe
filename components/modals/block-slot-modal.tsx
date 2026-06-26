"use client";

import { useEffect, useState } from "react";
import { X, Flame } from "lucide-react";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { useModalStore, useBlocksStore, useToastStore, type BlockReason } from "@/lib/store";
import { TIMES } from "@/lib/data";
import { cn } from "@/lib/cn";

const COURTS = ["Court 1", "Court 2", "Court 3", "Court 4", "Court 5", "Court 6"];
const REASONS: BlockReason[] = ["Maintenance", "Reserved", "Event", "Queuing"];
const DURS: Array<"1" | "2" | "3" | "all"> = ["1", "2", "3", "all"];

export function BlockSlotModal() {
  const active = useModalStore((s) => s.active);
  const close = useModalStore((s) => s.close);
  const open = active === "block-slot";

  const [court, setCourt] = useState("Court 1");
  const [time, setTime] = useState<string | null>(null);
  const [dur, setDur] = useState<"1" | "2" | "3" | "all">("1");
  const [reason, setReason] = useState<BlockReason>("Maintenance");
  const [timeError, setTimeError] = useState(false);

  useEffect(() => {
    if (open) {
      setCourt("Court 1");
      setTime(null);
      setDur("1");
      setReason("Maintenance");
      setTimeError(false);
    }
  }, [open]);

  const blocks = useBlocksStore((s) => s.blocks);
  const addBlock = useBlocksStore((s) => s.addBlock);
  const removeBlock = useBlocksStore((s) => s.removeBlock);
  const showToast = useToastStore((s) => s.show);

  const submit = () => {
    if (!time && dur !== "all") {
      setTimeError(true);
      return;
    }
    setTimeError(false);
    const all = TIMES.map((t) => t.t);
    let times: string[];
    let label: string;
    if (dur === "all") {
      times = all;
      label = "All day";
    } else {
      const idx = all.indexOf(time!);
      times = all.slice(idx, idx + parseInt(dur));
      label = `${time} (${dur}hr${parseInt(dur) > 1 ? "s" : ""})`;
    }
    const block = addBlock({ court, times, reason, label });
    const icon = reason === "Queuing" ? "🔥" : "🚫";
    showToast(`${icon} ${reason} — ${block.court} ${block.label}`);
    setTime(null);
  };

  return (
    <Dialog open={open} onOpenChange={(o) => !o && close()}>
      <DialogContent open={open} className="max-w-md p-6 max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>🚫 Block a slot</DialogTitle>
        </DialogHeader>

        <SectionLabel>Court</SectionLabel>
        <div className="grid grid-cols-3 gap-1.5">
          {COURTS.map((c) => (
            <PickButton key={c} active={court === c} onClick={() => setCourt(c)}>
              {c}
            </PickButton>
          ))}
        </div>

        <SectionLabel>Start time</SectionLabel>
        <div className="grid grid-cols-4 gap-1.5">
          {TIMES.map((slot) => (
            <PickButton key={slot.t} active={time === slot.t} onClick={() => setTime(slot.t)}>
              {slot.t}
            </PickButton>
          ))}
        </div>
        {timeError && (
          <div className="text-[11px] text-[var(--color-danger)] mt-1">Select a start time.</div>
        )}

        <SectionLabel>Duration</SectionLabel>
        <div className="grid grid-cols-4 gap-1.5">
          {DURS.map((d) => (
            <PickButton key={d} active={dur === d} onClick={() => setDur(d)}>
              {d === "all" ? "All day" : `${d} hr${d !== "1" ? "s" : ""}`}
            </PickButton>
          ))}
        </div>

        <SectionLabel>Reason</SectionLabel>
        <div className="grid grid-cols-4 gap-1.5">
          {REASONS.map((r) => (
            <PickButton
              key={r}
              active={reason === r}
              onClick={() => setReason(r)}
              accent={r === "Queuing"}
            >
              {r === "Queuing" ? (
                <span className="inline-flex items-center gap-1">
                  <Flame className="h-3 w-3" /> Queuing
                </span>
              ) : (
                r
              )}
            </PickButton>
          ))}
        </div>

        {reason === "Queuing" && (
          <div className="mt-2 px-3.5 py-2.5 bg-[var(--color-accent-dim)] rounded-md text-[11px] text-[var(--color-ink2)]">
            <strong className="text-[var(--color-accent)]">Premium feature:</strong> Creates a queuing
            event on the homepage where players can register interest. You&apos;ll see the total count of
            registrations.
          </div>
        )}

        <div className="flex gap-2 mt-5">
          <Button variant="outline" className="flex-1" onClick={close}>
            Cancel
          </Button>
          <Button variant="danger" className="flex-[2]" onClick={submit}>
            🚫 Block this slot
          </Button>
        </div>

        {blocks.length > 0 && (
          <div className="mt-5">
            <SectionLabel>Currently blocked</SectionLabel>
            <div className="space-y-1.5">
              {blocks.map((b) => {
                const icon = b.reason === "Queuing" ? "🔥" : "🚫";
                const regText =
                  b.reason === "Queuing" ? ` · ${b.registrations.length} registered` : "";
                return (
                  <div
                    key={b.id}
                    className="flex items-center justify-between bg-[var(--color-bg2)] border border-[var(--color-line)] rounded-md px-3 py-2"
                  >
                    <div className="flex flex-col gap-0.5">
                      <span className="text-xs font-bold text-[var(--color-ink)]">
                        {icon} {b.court}
                      </span>
                      <span className="font-mono-jet text-[11px] text-[var(--color-accent)]">
                        {b.label}
                      </span>
                      <span className="text-[10px] text-[var(--color-ink3)]">
                        {b.reason}
                        {regText}
                      </span>
                    </div>
                    <button
                      onClick={() => {
                        const r = removeBlock(b.id);
                        if (r) showToast(`✅ Unblocked — ${r.court} ${r.label}`);
                      }}
                      className="w-7 h-7 rounded-md border border-[var(--color-line)] flex items-center justify-center text-[var(--color-ink3)] hover:border-[var(--color-danger)] hover:text-[var(--color-danger)] hover:bg-rose-50 dark:hover:bg-rose-500/10 transition-colors"
                    >
                      <X className="h-3 w-3" />
                    </button>
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
}

function SectionLabel({ children }: { children: React.ReactNode }) {
  return (
    <div className="font-mono-jet text-[9px] font-medium tracking-wider uppercase text-[var(--color-ink4)] mt-3.5 mb-2">
      {children}
    </div>
  );
}

function PickButton({
  active,
  children,
  onClick,
  accent,
}: {
  active?: boolean;
  children: React.ReactNode;
  onClick?: () => void;
  accent?: boolean;
}) {
  return (
    <button
      onClick={onClick}
      className={cn(
        "py-1.5 px-1 rounded-md border-[1.5px] text-[11px] font-semibold transition-all text-center",
        active
          ? "border-[var(--color-accent)] bg-[var(--color-accent)] text-black"
          : accent
            ? "border-[var(--color-accent)] text-[var(--color-accent)] hover:bg-[var(--color-accent-dim)]"
            : "border-[var(--color-line)] text-[var(--color-ink3)] hover:border-[var(--color-accent)] hover:text-[var(--color-accent)]"
      )}
    >
      {children}
    </button>
  );
}
