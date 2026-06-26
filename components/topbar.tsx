"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Moon, Sun } from "lucide-react";
import { useThemeStore } from "@/lib/store";
import { cn } from "@/lib/cn";

export function Topbar() {
  const pathname = usePathname();
  const isAdmin = pathname?.startsWith("/admin");
  const theme = useThemeStore((s) => s.theme);
  const toggle = useThemeStore((s) => s.toggle);

  // Avoid hydration mismatch on the icon
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  return (
    <header
      className="sticky top-0 z-50 h-14 flex items-center justify-between px-4 sm:px-6 lg:px-12 border-b border-[var(--color-line)] backdrop-blur-xl"
      style={{ background: "color-mix(in srgb, var(--color-card) 96%, transparent)" }}
    >
      <Link href="/" className="flex items-center gap-2.5 tracking-tight group">
        <span className="block w-2 h-2 rounded-full bg-[var(--color-accent)]" />
        <span className="flex flex-col leading-none">
          <span className="font-display font-bold text-[17px]">SmashPoint</span>
          <span className="font-mono-jet text-[9px] text-[var(--color-ink4)] tracking-[0.1em] uppercase mt-0.5">
            Powered by Reservly
          </span>
        </span>
      </Link>

      <div className="flex items-center gap-2">
        <div className="flex bg-[var(--color-bg2)] border border-[var(--color-line)] rounded-lg p-[3px] gap-[2px]">
          <Link
            href="/"
            className={cn(
              "px-3 py-[5px] rounded-md text-[11px] font-semibold tracking-wide transition-all",
              !isAdmin
                ? "bg-[var(--color-card)] text-[var(--color-ink)] shadow-sm"
                : "text-[var(--color-ink3)] hover:text-[var(--color-ink)]"
            )}
          >
            Customer
          </Link>
          <Link
            href="/admin"
            className={cn(
              "px-3 py-[5px] rounded-md text-[11px] font-semibold tracking-wide transition-all",
              isAdmin
                ? "bg-[var(--color-card)] text-[var(--color-accent)] shadow-sm"
                : "text-[var(--color-ink3)] hover:text-[var(--color-ink)]"
            )}
          >
            Admin
          </Link>
        </div>

        <button
          onClick={toggle}
          className="w-9 h-9 rounded-md border border-[var(--color-line)] bg-[var(--color-card)] flex items-center justify-center text-[var(--color-ink)] hover:border-[var(--color-accent)] hover:text-[var(--color-accent)] transition-colors"
          aria-label="Toggle theme"
          title="Toggle theme"
        >
          {mounted && theme === "dark" ? (
            <Sun className="h-4 w-4" />
          ) : (
            <Moon className="h-4 w-4" />
          )}
        </button>
      </div>
    </header>
  );
}
