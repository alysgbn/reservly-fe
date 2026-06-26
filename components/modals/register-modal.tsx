"use client";

import { useEffect, useState } from "react";
import { Flame } from "lucide-react";
import { Dialog, DialogContent } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input, Label } from "@/components/ui/input";
import { useModalStore, useBlocksStore, useToastStore } from "@/lib/store";

export function RegisterModal() {
  const active = useModalStore((s) => s.active);
  const payload = useModalStore((s) => s.payload);
  const close = useModalStore((s) => s.close);
  const open = active === "register";

  const blocks = useBlocksStore((s) => s.blocks);
  const register = useBlocksStore((s) => s.registerInterest);
  const showToast = useToastStore((s) => s.show);

  const blockId = payload as number | null;
  const block = blocks.find((b) => b.id === blockId);

  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [error, setError] = useState(false);

  useEffect(() => {
    if (open) {
      setName("");
      setPhone("");
      setError(false);
    }
  }, [open]);

  const submit = () => {
    if (!name.trim()) {
      setError(true);
      return;
    }
    setError(false);
    if (!block) return;
    register(block.id, { name, phone: phone.trim() || "(no phone)", time: Date.now() });
    close();
    showToast(`✅ Registered — ${name} for ${block.court}`);
  };

  return (
    <Dialog open={open} onOpenChange={(o) => !o && close()}>
      <DialogContent open={open} className="max-w-sm p-7 text-center">
        <Flame className="h-8 w-8 text-[var(--color-accent)] mx-auto mb-3" />
        <h2 className="font-display font-bold text-base mb-1 tracking-tight">
          Register for this slot
        </h2>
        <p className="text-xs text-[var(--color-ink3)] mb-4">
          {block ? `${block.court} · ${block.label}` : ""}
        </p>
        <div className="text-left mb-3">
          <Label>Name</Label>
          <Input
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Juan dela Cruz"
          />
        </div>
        <div className="text-left mb-3">
          <Label>Phone</Label>
          <Input
            value={phone}
            type="tel"
            onChange={(e) => setPhone(e.target.value)}
            placeholder="09XX XXX XXXX"
          />
        </div>
        {error && (
          <div className="text-[11px] text-[var(--color-danger)] mb-2 text-left">
            Enter your name to register.
          </div>
        )}
        <Button className="w-full mt-1" onClick={submit}>
          Register interest
        </Button>
        <Button variant="outline" className="w-full mt-2" onClick={close}>
          Cancel
        </Button>
      </DialogContent>
    </Dialog>
  );
}
