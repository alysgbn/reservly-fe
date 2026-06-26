"use client";

import { useBookingStore } from "@/lib/store";
import { Input, Label, Select } from "@/components/ui/input";
import { PAY_METHODS } from "@/lib/data";
import { cn } from "@/lib/cn";

export function DetailsForm() {
  const draft = useBookingStore();

  return (
    <div className="space-y-3.5">
      <div className="grid grid-cols-2 gap-2.5">
        <div>
          <Label>First name</Label>
          <Input
            placeholder="Juan"
            value={draft.fname}
            onChange={(e) => draft.setField("fname", e.target.value)}
          />
        </div>
        <div>
          <Label>Last name</Label>
          <Input
            placeholder="dela Cruz"
            value={draft.lname}
            onChange={(e) => draft.setField("lname", e.target.value)}
          />
        </div>
      </div>
      <div>
        <Label>Mobile number</Label>
        <Input
          type="tel"
          placeholder="09XX XXX XXXX"
          value={draft.phone}
          onChange={(e) => draft.setField("phone", e.target.value)}
        />
      </div>
      <div>
        <Label>Email</Label>
        <Input
          type="email"
          placeholder="juan@email.com"
          value={draft.email}
          onChange={(e) => draft.setField("email", e.target.value)}
        />
      </div>
      <div>
        <Label>Duration</Label>
        <Select
          value={draft.duration}
          onChange={(e) => draft.setDuration(Number(e.target.value) as 1 | 2 | 3)}
        >
          <option value={1}>1 hour</option>
          <option value={2}>2 hours</option>
          <option value={3}>3 hours</option>
        </Select>
      </div>
      <div>
        <Label>Pay with</Label>
        <div className="grid grid-cols-3 gap-1.5 mt-1">
          {PAY_METHODS.map((p) => (
            <button
              key={p.value}
              type="button"
              onClick={() => draft.setPay(p.value as "GCash" | "Maya" | "Card")}
              className={cn(
                "border-[1.5px] rounded-md py-2.5 px-1.5 text-center cursor-pointer transition-all bg-[var(--color-card)]",
                draft.pay === p.value
                  ? "border-[var(--color-accent)] bg-[var(--color-accent-dim)]"
                  : "border-[var(--color-line)] hover:border-[var(--color-accent)]"
              )}
            >
              <span className="text-lg block mb-0.5">{p.icon}</span>
              <span className="text-[10px] font-semibold text-[var(--color-ink3)]">
                {p.value}
              </span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
