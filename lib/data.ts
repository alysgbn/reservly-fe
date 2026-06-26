// ─── COURTS ─────────────────────────────────────────────────
export type CourtTier = "Standard" | "Premium" | "VIP";

export interface Court {
  id: string;
  name: string;
  tier: CourtTier;
  basePrice: number; // PHP per hour off-peak
  peakPrice: number;
  floor: string;
  bookingsToday: number;
  status: "active" | "maintenance";
  visual: "v1" | "v2" | "v3";
}

export const COURTS: Court[] = [
  { id: "court-1", name: "Court 1", tier: "Standard", basePrice: 200, peakPrice: 250, floor: "Ground floor", bookingsToday: 7, status: "active", visual: "v1" },
  { id: "court-2", name: "Court 2", tier: "Standard", basePrice: 200, peakPrice: 250, floor: "Ground floor", bookingsToday: 5, status: "active", visual: "v1" },
  { id: "court-3", name: "Court 3", tier: "Premium", basePrice: 250, peakPrice: 300, floor: "2F AC", bookingsToday: 4, status: "maintenance", visual: "v2" },
  { id: "court-4", name: "Court 4", tier: "Premium", basePrice: 250, peakPrice: 300, floor: "2F AC", bookingsToday: 6, status: "active", visual: "v2" },
  { id: "court-5", name: "Court 5", tier: "VIP", basePrice: 300, peakPrice: 350, floor: "2F Private", bookingsToday: 4, status: "active", visual: "v3" },
  { id: "court-6", name: "Court 6", tier: "VIP", basePrice: 300, peakPrice: 350, floor: "2F Private", bookingsToday: 5, status: "active", visual: "v3" },
];

export const COURT_CARDS = [
  {
    name: "Courts 1 & 2",
    tier: "Standard" as CourtTier,
    price: 200,
    meta: "Ground floor · Air-cooled · 2 courts",
    tags: ["LED lighting", "Synthetic floor", "Locker room", "Water station"],
    rating: 4.7,
    reviews: 82,
    visual: "v1" as const,
    availability: { dot: "green" as const, text: "**3 slots open** today · Next: 2:00 PM" },
    popular: false,
  },
  {
    name: "Courts 3 & 4",
    tier: "Premium" as CourtTier,
    price: 250,
    meta: "2nd floor · Air-conditioned · 2 courts",
    tags: ["Full AC", "Pro netting", "Spectator area", "Sound system"],
    rating: 4.9,
    reviews: 124,
    visual: "v2" as const,
    availability: { dot: "amber" as const, text: "**1 slot left** today · Next: 4:00 PM" },
    popular: true,
  },
  {
    name: "Courts 5 & 6",
    tier: "VIP" as CourtTier,
    price: 300,
    meta: "2nd floor · Private entrance · 2 courts",
    tags: ["Full AC", "Private", "Free water", "Premium rackets"],
    rating: 4.8,
    reviews: 56,
    visual: "v3" as const,
    availability: { dot: "green" as const, text: "**4 slots open** today · Next: 1:00 PM" },
    popular: false,
  },
];

// ─── TIME SLOTS ─────────────────────────────────────────────
export interface TimeSlot {
  t: string; // display "6:00 AM"
  hour24: number;
  base: number; // base price for default Court 1
}

export const TIMES: TimeSlot[] = Array.from({ length: 18 }, (_, i) => {
  const h = 6 + i;
  const label = h < 12 ? `${h}:00 AM` : h === 12 ? "12:00 PM" : `${h - 12}:00 PM`;
  const base = h >= 15 && h < 22 ? 250 : 200;
  return { t: label, hour24: h, base };
});

// ─── BOOKINGS ──────────────────────────────────────────────
export type BookingStatus = "Confirmed" | "Pending" | "Cancelled";

export interface Booking {
  ref: string;
  name: string;
  phone: string;
  court: string;
  dur: number;
  amount: number;
  pay: string;
  status: BookingStatus;
  playdateTs: number;
  bookedAtTs: number;
}

const H = 3_600_000;
const D = 86_400_000;

function slotHour(off: number, now: number): number {
  const d = new Date(now);
  d.setMinutes(0, 0, 0);
  d.setHours(d.getHours() + off);
  return d.getTime();
}

export function seedBookings(now: number = Date.now()): Booking[] {
  return [
    { ref: "SP-2026-0848", name: "Marco Reyes", phone: "0917-123-4567", court: "Court 2", dur: 2, amount: 500, pay: "💙 GCash", status: "Confirmed", playdateTs: slotHour(1, now), bookedAtTs: now - 25 * 60_000 },
    { ref: "SP-2026-0847", name: "Ana Santos", phone: "0918-234-5678", court: "Court 5", dur: 1, amount: 300, pay: "💳 Card", status: "Confirmed", playdateTs: slotHour(2, now), bookedAtTs: now - 48 * 60_000 },
    { ref: "SP-2026-0846", name: "Kim Lim", phone: "0919-345-6789", court: "Court 4", dur: 1, amount: 300, pay: "💚 Maya", status: "Pending", playdateTs: slotHour(5, now), bookedAtTs: now - 10 * 60_000 },
    { ref: "SP-2026-0845", name: "Team Ballers PH", phone: "0920-456-7890", court: "Court 3", dur: 3, amount: 900, pay: "💚 Maya", status: "Confirmed", playdateTs: slotHour(3, now), bookedAtTs: now - 3 * H },
    { ref: "SP-2026-0844", name: "JP Villanueva", phone: "0923-789-0123", court: "Court 1", dur: 2, amount: 500, pay: "💙 GCash", status: "Confirmed", playdateTs: slotHour(4, now), bookedAtTs: now - 5 * H },
    { ref: "SP-2026-0843", name: "Luis Garcia", phone: "0921-567-8901", court: "Court 1", dur: 2, amount: 500, pay: "💙 GCash", status: "Confirmed", playdateTs: slotHour(-2, now), bookedAtTs: now - 1 * D - 2 * H },
    { ref: "SP-2026-0842", name: "Mia Dela Cruz", phone: "0922-678-9012", court: "Court 6", dur: 1, amount: 200, pay: "💙 GCash", status: "Cancelled", playdateTs: slotHour(-6, now), bookedAtTs: now - 1 * D - 6 * H },
    { ref: "SP-2026-0841", name: "Carlo Mendoza", phone: "0924-890-1234", court: "Court 2", dur: 2, amount: 600, pay: "💳 Card", status: "Confirmed", playdateTs: slotHour(7, now), bookedAtTs: now - 2 * 60_000 },
  ];
}

// ─── ADMIN DATA ─────────────────────────────────────────────
export const OCCUPANCY = [
  { name: "Court 1", pct: 90 },
  { name: "Court 2", pct: 75 },
  { name: "Court 3", pct: 60 },
  { name: "Court 4", pct: 83 },
  { name: "Court 5", pct: 55 },
  { name: "Court 6", pct: 70 },
];

export const WEEKLY_REVENUE = [
  { day: "Mon", amount: 5200 },
  { day: "Tue", amount: 6800 },
  { day: "Wed", amount: 7100 },
  { day: "Thu", amount: 9400 },
  { day: "Fri", amount: 8600 },
  { day: "Sat", amount: 7900 },
  { day: "Sun", amount: 9200 },
];

export const REVENUE_MONTHLY = [
  { month: "June 2026", bookings: 318, total: 187_400, gcash: 119_936, maya: 43_102, card: 24_362 },
  { month: "May 2026", bookings: 261, total: 153_400, gcash: 98_176, maya: 35_282, card: 19_942 },
  { month: "April 2026", bookings: 244, total: 143_200, gcash: 91_648, maya: 32_936, card: 18_616 },
];

export const TOP_CUSTOMERS = [
  { name: "Marco Reyes", phone: "0917-123-4567", bookings: 14, spent: 7000, favCourt: "Court 2", last: "Today" },
  { name: "Team Ballers PH", phone: "Group", bookings: 8, spent: 9600, favCourt: "Court 3", last: "Today" },
  { name: "Ana Santos", phone: "0918-234-5678", bookings: 11, spent: 4400, favCourt: "Court 5", last: "Today" },
];

export const TESTIMONIALS = [
  {
    quote: "Used to spend 20 minutes going back and forth on Messenger just to book. Now it takes me literally 30 seconds. The GCash checkout is smooth.",
    name: "Marco R.",
    detail: "Plays 3x/week · Court 2 regular",
    initials: "MR",
    avatarVariant: "a1" as const,
    stars: 5,
  },
  {
    quote: "Our barkada books Court 3 every Saturday. Love that we can see which slots are taken in real time — no more double bookings or awkward overlaps.",
    name: "Team Ballers PH",
    detail: "Group booking · Saturday regulars",
    initials: "TB",
    avatarVariant: "a2" as const,
    stars: 5,
  },
  {
    quote: "The VIP courts are legit — AC is strong, rackets included, and the private entrance means we don't wait in line. Worth the extra ₱100/hr for sure.",
    name: "Ana S.",
    detail: "Plays 2x/week · Court 5 regular",
    initials: "AS",
    avatarVariant: "a3" as const,
    stars: 4,
  },
];

export const PAY_METHODS = [
  { value: "GCash", icon: "💙" },
  { value: "Maya", icon: "💚" },
  { value: "Card", icon: "💳" },
] as const;

export const PAY_METHODS_WALKIN = [
  { value: "GCash", icon: "💙" },
  { value: "Maya", icon: "💚" },
  { value: "Card", icon: "💳" },
  { value: "Cash", icon: "💵" },
] as const;
