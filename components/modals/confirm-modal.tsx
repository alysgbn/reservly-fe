"use client";

import { Dialog, DialogContent } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { useModalStore, useBookingStore } from "@/lib/store";

export function ConfirmModal() {
  const active = useModalStore((s) => s.active);
  const payload = useModalStore((s) => s.payload);
  const close = useModalStore((s) => s.close);
  const open = active === "confirm";
  const reset = useBookingStore((s) => s.reset);

  const ref = (payload as string) || "SP-2026-0000";

  const handleClose = () => {
    close();
    reset();
  };

  return (
    <Dialog open={open} onOpenChange={(o) => !o && handleClose()}>
      <DialogContent open={open} className="max-w-sm p-9 text-center">
        <div className="text-5xl mb-3">🎉</div>
        <h2 className="font-display font-bold text-lg mb-1.5 tracking-tight">
          Booking confirmed
        </h2>
        <p className="text-xs text-[var(--color-ink3)] mb-1">Your court is reserved.</p>
        <div className="font-mono-jet text-lg font-semibold text-[var(--color-accent)] my-3.5 tracking-wider">
          {ref}
        </div>
        <p className="text-[11px] text-[var(--color-ink4)] mb-1">Show this at the front desk.</p>
        <Button className="mt-5 px-7" onClick={handleClose}>
          Done
        </Button>
      </DialogContent>
    </Dialog>
  );
}
