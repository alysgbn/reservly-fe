const H = 3_600_000;
const D = 86_400_000;

export function fmtDate(ts: number): string {
  const d = new Date(ts);
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const y = new Date(today.getTime() - D);
  const dd = new Date(d);
  dd.setHours(0, 0, 0, 0);
  if (dd.getTime() === today.getTime()) return "Today";
  if (dd.getTime() === y.getTime()) return "Yesterday";
  return d.toLocaleDateString("en-PH", { month: "short", day: "numeric" });
}

export function fmtTime(ts: number): string {
  return new Date(ts).toLocaleTimeString("en-PH", {
    hour: "numeric",
    minute: "2-digit",
    hour12: true,
  });
}

export function fmtEndTime(ts: number, durHours: number): string {
  return fmtTime(ts + durHours * H);
}

export function timeAgo(ts: number, now: number = Date.now()): string {
  const diff = now - ts;
  if (diff < 60_000) return "just now";
  if (diff < H) return `${Math.floor(diff / 60_000)}m ago`;
  if (diff < D) return `${Math.floor(diff / H)}h ago`;
  return `${Math.floor(diff / D)}d ago`;
}

export function formatPHP(n: number): string {
  return "₱" + n.toLocaleString("en-PH");
}

export function shortDate(d: Date): string {
  return d.toLocaleDateString("en-PH", {
    weekday: "short",
    month: "short",
    day: "numeric",
  });
}

export function longDate(d: Date): string {
  return d.toLocaleDateString("en-PH", {
    weekday: "long",
    month: "long",
    day: "numeric",
    year: "numeric",
  });
}
