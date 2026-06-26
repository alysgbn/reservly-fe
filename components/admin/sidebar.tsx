"use client";

import {
  ClipboardList,
  LayoutDashboard,
  Settings,
  Trophy,
  Users,
  Wallet,
  Lock,
  Check,
} from "lucide-react";
import { useBookingsStore, usePremiumStore } from "@/lib/store";
import { cn } from "@/lib/cn";

export type AdminTab =
  | "bookings"
  | "courts"
  | "settings"
  | "dashboard"
  | "revenue"
  | "customers";

interface Props {
  active: AdminTab;
  setActive: (t: AdminTab) => void;
}

const BASIC: Array<{ id: AdminTab; label: string; icon: typeof ClipboardList }> = [
  { id: "bookings", label: "Bookings", icon: ClipboardList },
  { id: "courts", label: "Courts", icon: Trophy },
  { id: "settings", label: "Settings", icon: Settings },
];

const PREMIUM: Array<{ id: AdminTab; label: string; icon: typeof LayoutDashboard }> = [
  { id: "dashboard", label: "Dashboard", icon: LayoutDashboard },
  { id: "revenue", label: "Revenue", icon: Wallet },
  { id: "customers", label: "Customers", icon: Users },
];

export function AdminSidebar({ active, setActive }: Props) {
  const bookingsCount = useBookingsStore((s) => s.bookings.length);
  const unlocked = usePremiumStore((s) => s.unlocked);

  return (
    <aside className="bg-[var(--color-card)] border-r border-[var(--color-line)] py-5 hidden lg:block">
      <Section label="Basic">
        {BASIC.map((item) => {
          const isActive = active === item.id;
          const Icon = item.icon;
          return (
            <button
              key={item.id}
              onClick={() => setActive(item.id)}
              className={cn(
                "flex items-center gap-2 px-2.5 py-2 rounded-md text-xs font-medium cursor-pointer w-full text-left transition-colors",
                isActive
                  ? "bg-[var(--color-accent-dim)] text-[var(--color-accent)] font-semibold"
                  : "text-[var(--color-ink3)] hover:bg-[var(--color-bg2)] hover:text-[var(--color-ink)]"
              )}
            >
              <Icon className="h-3.5 w-3.5" />
              {item.label}
              {item.id === "bookings" && (
                <span className="ml-auto bg-[var(--color-accent)] text-black text-[9px] font-bold px-1.5 py-px rounded-full">
                  {bookingsCount}
                </span>
              )}
            </button>
          );
        })}
      </Section>
      <Section label="Premium Analytics">
        {PREMIUM.map((item) => {
          const isActive = active === item.id;
          const Icon = item.icon;
          return (
            <button
              key={item.id}
              onClick={() => setActive(item.id)}
              className={cn(
                "flex items-center gap-2 px-2.5 py-2 rounded-md text-xs font-medium cursor-pointer w-full text-left transition-colors",
                isActive
                  ? "bg-[var(--color-accent-dim)] text-[var(--color-accent)] font-semibold"
                  : "text-[var(--color-ink3)] hover:bg-[var(--color-bg2)] hover:text-[var(--color-ink)]"
              )}
            >
              <Icon className="h-3.5 w-3.5" />
              {item.label}
              <span className="ml-auto text-[var(--color-ink3)]">
                {unlocked ? (
                  <Check className="h-3 w-3 text-[var(--color-accent)]" />
                ) : (
                  <Lock className="h-3 w-3" />
                )}
              </span>
            </button>
          );
        })}
      </Section>
    </aside>
  );
}

function Section({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="px-3 pb-4">
      <div className="font-mono-jet text-[9px] font-medium tracking-wider uppercase text-[var(--color-ink4)] px-2.5 mb-1.5">
        {label}
      </div>
      <div className="space-y-0.5">{children}</div>
    </div>
  );
}
