"use client";

import { Button } from "@/components/ui/button";
import { Input, Label, Select } from "@/components/ui/input";

export function SettingsPanel() {
  return (
    <>
      <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
        <div>
          <h1 className="font-display font-bold text-xl tracking-tight">Settings</h1>
          <p className="text-xs text-[var(--color-ink3)] mt-0.5">
            Court and booking configuration
          </p>
        </div>
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-3.5">
        <div
          className="bg-[var(--color-card)] rounded-xl border border-[var(--color-line)] p-5 space-y-3"
          style={{ boxShadow: "var(--shadow-soft)" }}
        >
          <div className="font-display font-bold text-[13px] mb-2 tracking-tight">
            Business info
          </div>
          <div>
            <Label>Court name</Label>
            <Input defaultValue="SmashPoint Badminton" />
          </div>
          <div>
            <Label>Address</Label>
            <Input defaultValue="123 Katipunan Ave, Quezon City" />
          </div>
          <div>
            <Label>Contact</Label>
            <Input defaultValue="0917-XXX-XXXX" />
          </div>
          <Button size="sm">Save</Button>
        </div>
        <div
          className="bg-[var(--color-card)] rounded-xl border border-[var(--color-line)] p-5 space-y-3"
          style={{ boxShadow: "var(--shadow-soft)" }}
        >
          <div className="font-display font-bold text-[13px] mb-2 tracking-tight">Hours</div>
          <div>
            <Label>Open</Label>
            <Input defaultValue="6:00 AM" />
          </div>
          <div>
            <Label>Close</Label>
            <Input defaultValue="12:00 AM" />
          </div>
          <div>
            <Label>Advance booking</Label>
            <Select defaultValue="7">
              <option value="7">7 days</option>
              <option value="14">14 days</option>
              <option value="30">30 days</option>
            </Select>
          </div>
          <Button size="sm">Save</Button>
        </div>
      </div>
    </>
  );
}
