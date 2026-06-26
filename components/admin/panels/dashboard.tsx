"use client";

import { ArrowUpRight, Download, Plus, Ban, Banknote } from "lucide-react";
import { OCCUPANCY, WEEKLY_REVENUE } from "@/lib/data";
import { PremiumLock } from "../premium-lock";
import { useModalStore } from "@/lib/store";

const KPI = [
  { label: "Today's revenue", value: "₱9,450", sub: "↑ 12%", up: true },
  { label: "Bookings today", value: "18", sub: "↑ 3 more", up: true },
  { label: "Occupancy", value: "74%", sub: "↑ 8%", up: true },
  { label: "Monthly", value: "₱187k", sub: "↑ 22%", up: true },
];

const UPCOMING = [
  { time: "3:00 PM", name: "Marco Reyes", meta: "Court 2 · 2 hrs · GCash ✓", amount: 500, accent: "ok" },
  { time: "4:00 PM", name: "Ana Santos", meta: "Court 5 · 1 hr · Card ✓", amount: 250, accent: "ok" },
  { time: "5:00 PM", name: "Team Ballers PH", meta: "Court 3 · 3 hrs · Maya ✓", amount: 750, accent: "ok" },
  { time: "6:00 PM", name: "JP Villanueva", meta: "Court 1 · 2 hrs · GCash ✓", amount: 500, accent: "ok" },
  { time: "7:00 PM", name: "Kim Lim", meta: "Court 4 · 1 hr · Pending", amount: 300, accent: "warn" },
];

export function DashboardPanel() {
  const open = useModalStore((s) => s.open);
  const max = Math.max(...WEEKLY_REVENUE.map((d) => d.amount));

  return (
    <div className="relative">
      <PremiumLock
        title="Analytics Dashboard"
        desc="Revenue trends, court occupancy, upcoming bookings timeline, weekly revenue charts, and quick actions — all in one view."
      />
      <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
        <div>
          <h1 className="font-display font-bold text-xl tracking-tight">Good morning, Owner</h1>
          <p className="text-xs text-[var(--color-ink3)] mt-0.5">Thursday, June 25, 2026</p>
        </div>
        <div className="text-xs text-[var(--color-ink3)] bg-[var(--color-card)] border border-[var(--color-line)] px-3 py-1.5 rounded-md font-mono-jet">
          18 bookings today
        </div>
      </div>

      {/* KPIs */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 mb-5">
        {KPI.map((k) => (
          <div
            key={k.label}
            className="bg-[var(--color-card)] rounded-xl border border-[var(--color-line)] p-4 hover:border-[var(--color-accent)] transition-all"
            style={{ boxShadow: "var(--shadow-soft)" }}
          >
            <div className="text-[11px] text-[var(--color-ink3)] mb-1.5 font-medium">{k.label}</div>
            <div className="font-mono-jet text-2xl font-semibold text-[var(--color-ink)] leading-none tracking-tight">
              {k.value}
            </div>
            <div className={`text-[10px] mt-1.5 font-semibold ${k.up ? "text-[var(--color-accent)]" : "text-[var(--color-danger)]"}`}>
              {k.sub}
            </div>
          </div>
        ))}
      </div>

      <div className="grid lg:grid-cols-[2fr_1fr] gap-3.5 mb-4">
        {/* Upcoming timeline */}
        <Card>
          <CardTitle>
            Upcoming <span className="text-[11px] text-[var(--color-accent)] cursor-pointer font-medium ml-auto">View all →</span>
          </CardTitle>
          <div className="grid grid-cols-[auto_1fr] gap-x-3 gap-y-2">
            {UPCOMING.map((u, i) => (
              <div key={i} className="contents">
                <div className="font-mono-jet text-[11px] text-[var(--color-ink4)] pt-1 whitespace-nowrap">
                  {u.time}
                </div>
                <div
                  className="bg-[var(--color-bg2)] rounded-md px-3 py-2 border-l-[3px]"
                  style={{
                    borderLeftColor:
                      u.accent === "warn" ? "var(--color-warn)" : "var(--color-accent)",
                  }}
                >
                  <span
                    className="font-mono-jet text-[11px] font-semibold float-right"
                    style={{
                      color: u.accent === "warn" ? "var(--color-warn)" : "var(--color-accent)",
                    }}
                  >
                    ₱{u.amount}
                  </span>
                  <div className="text-xs font-semibold text-[var(--color-ink)]">{u.name}</div>
                  <div className="text-[10px] text-[var(--color-ink3)] mt-0.5">{u.meta}</div>
                </div>
              </div>
            ))}
          </div>
        </Card>

        <div className="flex flex-col gap-3.5">
          <Card>
            <CardTitle>Occupancy</CardTitle>
            <div className="grid grid-cols-2 gap-2">
              {OCCUPANCY.map((o) => (
                <div
                  key={o.name}
                  className="bg-[var(--color-bg2)] rounded-md p-2.5 border border-[var(--color-line)]"
                >
                  <div className="flex justify-between items-center mb-1.5">
                    <span className="text-[11px] font-semibold text-[var(--color-ink)]">
                      {o.name}
                    </span>
                    <span className="font-mono-jet text-[11px] font-semibold text-[var(--color-accent)]">
                      {o.pct}%
                    </span>
                  </div>
                  <div className="h-1 bg-[var(--color-line)] rounded-full overflow-hidden">
                    <div
                      className="h-full bg-[var(--color-accent)] rounded-full transition-all"
                      style={{ width: `${o.pct}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </Card>

          <Card>
            <CardTitle>Quick actions</CardTitle>
            <div className="grid grid-cols-2 gap-2">
              <QaButton icon={Plus} title="Walk-in" sub="Add booking" onClick={() => open("walkin")} />
              <QaButton icon={Ban} title="Block slot" sub="Maintenance" onClick={() => open("block-slot")} />
              <QaButton icon={Banknote} title="Refund" sub="Cancel" />
              <QaButton icon={Download} title="Export" sub="Report" />
            </div>
          </Card>
        </div>
      </div>

      {/* Revenue chart */}
      <Card>
        <CardTitle>
          Revenue this week
          <span className="text-[11px] text-[var(--color-accent)] cursor-pointer font-medium ml-auto">
            Monthly →
          </span>
        </CardTitle>
        <div className="flex items-baseline gap-2 mb-3.5">
          <span className="font-mono-jet text-2xl font-semibold text-[var(--color-ink)]">
            ₱54,200
          </span>
          <span className="text-xs text-[var(--color-ink4)]">this week</span>
          <span className="text-[11px] text-[var(--color-accent)] font-semibold flex items-center gap-0.5">
            <ArrowUpRight className="h-3 w-3" /> 18%
          </span>
        </div>
        <div className="flex items-end gap-1.5 h-[70px] mb-1.5">
          {WEEKLY_REVENUE.map((d, i) => {
            const h = Math.round((d.amount / max) * 100);
            const isToday = i === 3;
            return (
              <div key={d.day} className="flex-1 flex flex-col items-center gap-0.5">
                <div
                  className={`w-full rounded-t-md cursor-pointer transition-colors ${
                    isToday
                      ? "bg-[var(--color-accent)]"
                      : "bg-[var(--color-accent-dim)] hover:bg-[var(--color-accent)]"
                  }`}
                  style={{ height: `${h}%` }}
                  title={`₱${d.amount.toLocaleString()}`}
                />
              </div>
            );
          })}
        </div>
        <div className="flex justify-around mt-1">
          {WEEKLY_REVENUE.map((d) => (
            <span
              key={d.day}
              className="font-mono-jet text-[9px] text-[var(--color-ink4)] flex-1 text-center"
            >
              {d.day}
            </span>
          ))}
        </div>
      </Card>
    </div>
  );
}

function Card({ children }: { children: React.ReactNode }) {
  return (
    <div
      className="bg-[var(--color-card)] rounded-xl border border-[var(--color-line)] p-5"
      style={{ boxShadow: "var(--shadow-soft)" }}
    >
      {children}
    </div>
  );
}

function CardTitle({ children }: { children: React.ReactNode }) {
  return (
    <div className="font-display font-bold text-[13px] mb-3.5 tracking-tight flex items-center">
      {children}
    </div>
  );
}

function QaButton({
  icon: Icon,
  title,
  sub,
  onClick,
}: {
  icon: React.ComponentType<{ className?: string }>;
  title: string;
  sub: string;
  onClick?: () => void;
}) {
  return (
    <button
      onClick={onClick}
      className="bg-[var(--color-bg2)] border border-[var(--color-line)] rounded-md p-2.5 cursor-pointer text-left transition-all hover:border-[var(--color-accent)] hover:bg-[var(--color-accent-dim)]"
    >
      <Icon className="h-[18px] w-[18px] mb-1 text-[var(--color-ink)]" />
      <div className="text-[11px] font-semibold text-[var(--color-ink)]">{title}</div>
      <div className="text-[10px] text-[var(--color-ink4)]">{sub}</div>
    </button>
  );
}
