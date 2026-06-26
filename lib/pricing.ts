export const COURT_RATES: Record<string, number> = {
  "Court 1": 200,
  "Court 2": 200,
  "Court 3": 250,
  "Court 4": 250,
  "Court 5": 300,
  "Court 6": 300,
};

export function rateFor(court: string, hour24: number | null): number {
  const base = COURT_RATES[court] ?? 200;
  if (hour24 !== null && hour24 >= 15 && hour24 < 22) return base + 50;
  return base;
}

export function rateForLabel(court: string, label: string | null): number {
  if (!label) return COURT_RATES[court] ?? 200;
  const m = label.match(/(\d+):00 (AM|PM)/);
  if (!m) return COURT_RATES[court] ?? 200;
  let h = parseInt(m[1]);
  if (m[2] === "PM" && h !== 12) h += 12;
  if (m[2] === "AM" && h === 12) h = 0;
  return rateFor(court, h);
}

export function bookingFee(total: number): number {
  return Math.round(total * 0.025);
}

export function deterministicBooked(slotIndex: number, day: number, month: number): boolean {
  // Mirrors HTML: TIMES.forEach((t,i) => t.b = (i+seed)%5===0)
  const seed = day + month;
  return (slotIndex + seed) % 5 === 0;
}
