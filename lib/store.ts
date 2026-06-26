"use client";

import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";
import { seedBookings, type Booking } from "./data";

// ─── THEME ──────────────────────────────────────────────────
type Theme = "light" | "dark";
interface ThemeState {
  theme: Theme;
  setTheme: (t: Theme) => void;
  toggle: () => void;
}
export const useThemeStore = create<ThemeState>()(
  persist(
    (set, get) => ({
      theme: "light",
      setTheme: (theme) => {
        document.documentElement.setAttribute("data-theme", theme);
        set({ theme });
      },
      toggle: () => {
        const next = get().theme === "light" ? "dark" : "light";
        document.documentElement.setAttribute("data-theme", next);
        set({ theme: next });
      },
    }),
    {
      name: "reservly-theme",
      storage: createJSONStorage(() => localStorage),
    }
  )
);

// ─── BOOKING DRAFT ─────────────────────────────────────────
type PayMethod = "GCash" | "Maya" | "Card";
interface BookingDraft {
  step: 1 | 2 | 3 | 4;
  date: number | null; // timestamp
  court: string;
  time: string | null;
  duration: 1 | 2 | 3;
  pay: PayMethod;
  fname: string;
  lname: string;
  phone: string;
  email: string;

  setStep: (step: 1 | 2 | 3 | 4) => void;
  setDate: (d: Date | null) => void;
  setCourt: (c: string) => void;
  setTime: (t: string | null) => void;
  setDuration: (d: 1 | 2 | 3) => void;
  setPay: (p: PayMethod) => void;
  setField: (key: "fname" | "lname" | "phone" | "email", value: string) => void;
  reset: () => void;
}
export const useBookingStore = create<BookingDraft>((set) => ({
  step: 1,
  date: null,
  court: "Court 1",
  time: null,
  duration: 1,
  pay: "GCash",
  fname: "",
  lname: "",
  phone: "",
  email: "",
  setStep: (step) => set({ step }),
  setDate: (d) => set({ date: d?.getTime() ?? null }),
  setCourt: (court) => set({ court }),
  setTime: (time) => set({ time }),
  setDuration: (duration) => set({ duration }),
  setPay: (pay) => set({ pay }),
  setField: (key, value) => set({ [key]: value } as Partial<BookingDraft>),
  reset: () =>
    set({
      step: 1,
      date: null,
      time: null,
      court: "Court 1",
      duration: 1,
      pay: "GCash",
      fname: "",
      lname: "",
      phone: "",
      email: "",
    }),
}));

// ─── BLOCKED SLOTS / QUEUE ─────────────────────────────────
export type BlockReason = "Maintenance" | "Reserved" | "Event" | "Queuing";

export interface QueueRegistration {
  name: string;
  phone: string;
  time: number;
}

export interface BlockedSlot {
  id: number;
  court: string;
  times: string[];
  reason: BlockReason;
  label: string;
  registrations: QueueRegistration[];
}

interface BlocksState {
  blocks: BlockedSlot[];
  addBlock: (b: Omit<BlockedSlot, "id" | "registrations">) => BlockedSlot;
  removeBlock: (id: number) => BlockedSlot | undefined;
  registerInterest: (id: number, reg: QueueRegistration) => void;
}
export const useBlocksStore = create<BlocksState>((set, get) => ({
  blocks: [],
  addBlock: (b) => {
    const block: BlockedSlot = { ...b, id: Date.now(), registrations: [] };
    set({ blocks: [...get().blocks, block] });
    return block;
  },
  removeBlock: (id) => {
    const block = get().blocks.find((b) => b.id === id);
    set({ blocks: get().blocks.filter((b) => b.id !== id) });
    return block;
  },
  registerInterest: (id, reg) => {
    set({
      blocks: get().blocks.map((b) =>
        b.id === id ? { ...b, registrations: [...b.registrations, reg] } : b
      ),
    });
  },
}));

// ─── BOOKINGS (admin list) ─────────────────────────────────
interface BookingsState {
  bookings: Booking[];
  addBooking: (b: Booking) => void;
  nextRef: () => string;
}
export const useBookingsStore = create<BookingsState>((set, get) => ({
  bookings: seedBookings(),
  addBooking: (b) => set({ bookings: [b, ...get().bookings] }),
  nextRef: () => {
    const nums = get().bookings.map((b) => parseInt(b.ref.split("-")[2]));
    return "SP-2026-" + String(Math.max(...nums) + 1).padStart(4, "0");
  },
}));

// ─── PREMIUM UNLOCK ────────────────────────────────────────
interface PremiumState {
  unlocked: boolean;
  unlock: () => void;
}
export const usePremiumStore = create<PremiumState>((set) => ({
  unlocked: false,
  unlock: () => set({ unlocked: true }),
}));

// ─── TOAST ─────────────────────────────────────────────────
interface ToastState {
  message: string | null;
  show: (msg: string) => void;
  hide: () => void;
}
export const useToastStore = create<ToastState>((set) => {
  let timer: ReturnType<typeof setTimeout> | null = null;
  return {
    message: null,
    show: (message) => {
      set({ message });
      if (timer) clearTimeout(timer);
      timer = setTimeout(() => set({ message: null }), 3000);
    },
    hide: () => set({ message: null }),
  };
});

// ─── MODAL ORCHESTRATION ───────────────────────────────────
type ModalName =
  | "announcement"
  | "walkin"
  | "block-slot"
  | "register"
  | "confirm"
  | null;

interface ModalState {
  active: ModalName;
  payload: unknown;
  open: (name: Exclude<ModalName, null>, payload?: unknown) => void;
  close: () => void;
}
export const useModalStore = create<ModalState>((set) => ({
  active: null,
  payload: null,
  open: (name, payload = null) => set({ active: name, payload }),
  close: () => set({ active: null, payload: null }),
}));
