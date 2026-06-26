"use client";

import { useEffect, useState } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input, Label } from "@/components/ui/input";
import {
  useModalStore,
  useBookingsStore,
  useToastStore,
} from "@/lib/store";
import { PAY_METHODS_WALKIN, TIMES } from "@/lib/data";
import { rateForLabel } from "@/lib/pricing";
import { cn } from "@/lib/cn";

const COURTS = ["Court 1", "Court 2", "Court 3", "Court 4", "Court 5", "Court 6"];

export function WalkInModal() {
  const active = useModalStore((s) => s.active);
  const close = useModalStore((s) => s.close);
  const open = active === "walkin";

  const [court, setCourt] = useState("Court 1");
  const [time, setTime] = useState<string | null>(null);
  const [duration, setDuration] = useState<1 | 2 | 3>(1);
  const [pay, setPay] = useState("💙 GCash");
  const [fname, setFname] = useState("");
  const [lname, setLname] = useState("");
  const [phone, setPhone] = useState("");
  const [errors, setErrors] = useState<{ name?: boolean; time?: boolean }>({});

  useEffect(() => {
    if (open) {
      setCourt("Court 1");
      setTime(null);
      setDuration(1);
      setPay("💙 GCash");
      setFname("");
      setLname("");
      setPhone("");
      setErrors({});
    }
  }, [open]);

  const total = rateForLabel(court, time) * duration;
  const startHour = new Date().getHours();

  const addBooking = useBookingsStore((s) => s.addBooking);
  const nextRef = useBookingsStore((s) => s.nextRef);
  const showToast = useToastStore((s) => s.show);

  const submit = () => {
    const errs: typeof errors = {};
    if (!fname.trim() && !lname.trim()) errs.name = true;
    if (!time) errs.time = true;
    setErrors(errs);
    if (errs.name || errs.time) return;

    const m = time!.match(/(\d+):00 (AM|PM)/);
    if (!m) return;
    let h = parseInt(m[1]);
    if (m[2] === "PM" && h !== 12) h += 12;
    if (m[2] === "AM" && h === 12) h = 0;
    const pd = new Date();
    pd.setHours(h, 0, 0, 0);

    const ref = nextRef();
    addBooking({
      ref,
      name: [fname, lname].filter(Boolean).join(" ") || "Walk-in Guest",
      phone: phone.trim() || "(walk-in)",
      court,
      dur: duration,
      amount: total,
      pay,
      status: "Confirmed",
      playdateTs: pd.getTime(),
      bookedAtTs: Date.now(),
    });
    close();
    showToast("✓ Walk-in added — " + ref);
  };

  return (
    <Dialog open={open} onOpenChange={(o) => !o && close()}>
      <DialogContent open={open} className="max-w-lg p-6 max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>Add walk-in</DialogTitle>
        </DialogHeader>

        <SectionLabel>Customer</SectionLabel>
        <div className="grid grid-cols-2 gap-2 mt-1">
          <div>
            <Label>First name</Label>
            <Input value={fname} onChange={(e) => setFname(e.target.value)} placeholder="Juan" />
          </div>
          <div>
            <Label>Last name</Label>
            <Input value={lname} onChange={(e) => setLname(e.target.value)} placeholder="dela Cruz" />
          </div>
        </div>
        <div className="mt-2">
          <Label>Mobile</Label>
          <Input value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="09XX XXX XXXX" />
        </div>

        <SectionLabel>Court</SectionLabel>
        <div className="grid grid-cols-3 gap-1.5">
          {COURTS.map((c) => (
            <PickButton key={c} active={court === c} onClick={() => setCourt(c)}>
              {c}
            </PickButton>
          ))}
        </div>

        <SectionLabel>Time</SectionLabel>
        <div className="grid grid-cols-4 gap-1.5">
          {TIMES.map((slot) => {
            const m = slot.t.match(/(\d+):/);
            const h = m ? parseInt(m[1]) + (slot.t.includes("PM") && parseInt(m[1]) !== 12 ? 12 : 0) : 0;
            const isPast = h < startHour;
            return (
              <PickButton
                key={slot.t}
                active={time === slot.t}
                disabled={isPast}
                onClick={() => setTime(slot.t)}
              >
                {slot.t}
              </PickButton>
            );
          })}
        </div>
        {errors.time && (
          <div className="text-[11px] text-[var(--color-danger)] mt-1">Select a time.</div>
        )}

        <SectionLabel>Duration</SectionLabel>
        <div className="grid grid-cols-3 gap-1.5">
          {[1, 2, 3].map((d) => (
            <PickButton key={d} active={duration === d} onClick={() => setDuration(d as 1 | 2 | 3)}>
              {d} hr{d > 1 ? "s" : ""}
            </PickButton>
          ))}
        </div>

        <SectionLabel>Payment</SectionLabel>
        <div className="grid grid-cols-4 gap-1.5">
          {PAY_METHODS_WALKIN.map((p) => {
            const value = `${p.icon} ${p.value}`;
            return (
              <button
                key={p.value}
                onClick={() => setPay(value)}
                className={cn(
                  "rounded-md border-[1.5px] py-2.5 px-1.5 text-center cursor-pointer transition-all",
                  pay === value
                    ? "border-[var(--color-accent)] bg-[var(--color-accent-dim)]"
                    : "border-[var(--color-line)] hover:border-[var(--color-accent)]"
                )}
              >
                <span className="text-base block mb-0.5">{p.icon}</span>
                <span className="text-[10px] font-semibold text-[var(--color-ink3)]">{p.value}</span>
              </button>
            );
          })}
        </div>

        <div className="mt-4 px-3.5 py-2.5 bg-[var(--color-accent-dim)] rounded-md flex justify-between items-center">
          <span className="text-xs text-[var(--color-ink3)]">Total</span>
          <span className="font-mono-jet text-base font-semibold text-[var(--color-accent)]">
            ₱{total.toLocaleString()}
          </span>
        </div>
        {errors.name && (
          <div className="text-[11px] text-[var(--color-danger)] mt-1">Enter customer name.</div>
        )}

        <div className="flex gap-2 mt-5">
          <Button variant="outline" className="flex-1" onClick={close}>
            Cancel
          </Button>
          <Button className="flex-[2]" onClick={submit}>
            Confirm walk-in
          </Button>
        </div>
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
  disabled,
}: {
  active?: boolean;
  children: React.ReactNode;
  onClick?: () => void;
  disabled?: boolean;
}) {
  return (
    <button
      disabled={disabled}
      onClick={onClick}
      className={cn(
        "py-1.5 px-1 rounded-md border-[1.5px] text-[11px] font-semibold transition-all text-center",
        disabled && "opacity-30 cursor-not-allowed",
        !disabled &&
          (active
            ? "border-[var(--color-accent)] bg-[var(--color-accent)] text-black"
            : "border-[var(--color-line)] text-[var(--color-ink3)] hover:border-[var(--color-accent)] hover:text-[var(--color-accent)]")
      )}
    >
      {children}
    </button>
  );
}
