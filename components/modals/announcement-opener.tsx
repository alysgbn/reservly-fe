"use client";

import { useEffect } from "react";
import { useModalStore } from "@/lib/store";

const STORAGE_KEY = "reservly-announcement-seen";

export function AnnouncementOpener() {
  const open = useModalStore((s) => s.open);
  useEffect(() => {
    try {
      const seen = sessionStorage.getItem(STORAGE_KEY);
      if (!seen) {
        // tiny delay so hero animates first
        const t = setTimeout(() => {
          open("announcement");
          sessionStorage.setItem(STORAGE_KEY, "1");
        }, 400);
        return () => clearTimeout(t);
      }
    } catch {
      // ignore
    }
  }, [open]);
  return null;
}
