"use client";

import { Calendar } from "./booking/calendar";
import { TimeGrid } from "./booking/time-grid";
import { DetailsForm } from "./booking/details-form";
import { Review } from "./booking/review";
import { SummaryCard } from "./booking/summary-card";
import { Button } from "@/components/ui/button";
import { ArrowLeft, ArrowRight, CheckCircle2, Lock, Play, RefreshCw, ShieldCheck } from "lucide-react";
import { useBookingStore, useModalStore, useBookingsStore } from "@/lib/store";
import { cn } from "@/lib/cn";

export function BookingSection() {
  const step = useBookingStore((s) => s.step);
  const setStep = useBookingStore((s) => s.setStep);
  const open = useModalStore((s) => s.open);

  const STEPS = [
    { n: 1, label: "Date" },
    { n: 2, label: "Time" },
    { n: 3, label: "Details" },
  ];

  const handleConfirm = () => {
    const draft = useBookingStore.getState();
    const ref = useBookingsStore.getState().nextRef();
    open("confirm", ref);

    // also append to bookings list
    const slot = draft.time;
    if (slot && draft.date) {
      const m = slot.match(/(\d+):00 (AM|PM)/);
      if (m) {
        let h = parseInt(m[1]);
        if (m[2] === "PM" && h !== 12) h += 12;
        if (m[2] === "AM" && h === 12) h = 0;
        const pd = new Date(draft.date);
        pd.setHours(h, 0, 0, 0);
        const payIcon =
          draft.pay === "GCash" ? "💙 GCash" : draft.pay === "Maya" ? "💚 Maya" : "💳 Card";
        useBookingsStore.getState().addBooking({
          ref,
          name: [draft.fname, draft.lname].filter(Boolean).join(" ") || "Online Guest",
          phone: draft.phone || "(not provided)",
          court: draft.court,
          dur: draft.duration,
          amount: 200 * draft.duration, // simplified
          pay: payIcon,
          status: "Confirmed",
          playdateTs: pd.getTime(),
          bookedAtTs: Date.now(),
        });
      }
    }
  };

  const runDemo = async () => {
    document.getElementById("book")?.scrollIntoView({ behavior: "smooth", block: "start" });
    const draft = useBookingStore.getState();
    draft.reset();
    setStep(1);

    await sleep(700);
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    draft.setDate(today);

    await sleep(700);
    setStep(2);

    await sleep(600);
    draft.setCourt("Court 3");
    await sleep(300);
    draft.setTime("5:00 PM");

    await sleep(900);
    setStep(3);
    draft.setField("fname", "Juan");
    draft.setField("lname", "dela Cruz");
    draft.setField("phone", "0917 123 4567");
    draft.setField("email", "juan@email.com");
    draft.setDuration(2);
    draft.setPay("GCash");

    await sleep(1200);
    setStep(4);
  };

  return (
    <section
      id="book"
      className="relative overflow-hidden px-4 sm:px-6 lg:px-12 py-10 sm:py-14 bg-[var(--color-bg2)]"
    >
      <div
        className="absolute -top-24 -right-24 w-[400px] h-[400px] pointer-events-none opacity-50"
        style={{ background: "radial-gradient(circle, var(--color-accent-dim), transparent 70%)" }}
      />
      <div className="max-w-[1120px] mx-auto relative z-10">
        <div className="flex flex-wrap items-end justify-between gap-3 mb-7">
          <div>
            <div className="font-mono-jet text-[10px] text-[var(--color-accent)] tracking-widest uppercase mb-2">
              Reserve
            </div>
            <h2 className="font-display font-bold text-2xl sm:text-3xl lg:text-4xl tracking-tight mb-1.5">
              Book a court
            </h2>
            <p className="text-[var(--color-ink3)] text-sm">
              No account needed — just pick, pay, and play.
            </p>
          </div>
          <div className="flex gap-3 items-center flex-wrap">
            <div className="flex gap-4">
              <div className="text-right">
                <div className="font-mono-jet text-base font-bold text-[var(--color-accent)]">47</div>
                <div className="text-[10px] text-[var(--color-ink4)]">Bookings today</div>
              </div>
              <div className="text-right">
                <div className="font-mono-jet text-base font-bold text-[var(--color-ink)]">
                  5–8pm
                </div>
                <div className="text-[10px] text-[var(--color-ink4)]">Peak hours</div>
              </div>
            </div>
            <Button variant="soft" size="sm" onClick={runDemo}>
              <Play className="h-3.5 w-3.5 fill-current" />
              Try demo booking
            </Button>
          </div>
        </div>

        <div className="grid lg:grid-cols-[1fr_340px] gap-6 items-start">
          <div
            className="bg-[var(--color-card)] border border-[var(--color-line)] rounded-2xl overflow-hidden"
            style={{ boxShadow: "var(--shadow-card)" }}
          >
            <div className="bg-gradient-to-r from-[#041a0a] to-[#0a1a10] text-white/70 text-xs font-semibold px-5 py-3 flex items-center gap-2 font-display tracking-tight">
              🏸 SmashPoint Booking
              <span className="ml-auto flex items-center gap-1.5 font-mono-jet text-[10px] text-[var(--color-accent)] tracking-wider uppercase">
                <span className="w-1.5 h-1.5 bg-[var(--color-accent)] rounded-full animate-blink" />
                Live
              </span>
            </div>
            <div className="flex border-b border-[var(--color-line)]">
              {STEPS.map((s) => (
                <button
                  key={s.n}
                  onClick={() => setStep(s.n as 1 | 2 | 3)}
                  className={cn(
                    "flex-1 px-2 py-3 text-center text-xs font-semibold cursor-pointer border-b-2 transition-all tracking-wide",
                    step === s.n
                      ? "text-[var(--color-accent)] border-[var(--color-accent)] bg-[var(--color-accent-dim)]"
                      : "text-[var(--color-ink3)] border-transparent hover:text-[var(--color-ink)]"
                  )}
                >
                  <span
                    className={cn(
                      "inline-flex items-center justify-center w-[18px] h-[18px] rounded-full text-[10px] font-bold mr-1.5",
                      step === s.n
                        ? "bg-[var(--color-accent)] text-black"
                        : "bg-[var(--color-bg2)] text-[var(--color-ink3)] border border-[var(--color-line)]"
                    )}
                  >
                    {s.n}
                  </span>
                  {s.label}
                </button>
              ))}
              {step === 4 && (
                <div className="flex-1 px-2 py-3 text-center text-xs font-semibold text-[var(--color-accent)] border-b-2 border-[var(--color-accent)] bg-[var(--color-accent-dim)] tracking-wide">
                  <span className="inline-flex items-center justify-center w-[18px] h-[18px] rounded-full text-[10px] font-bold mr-1.5 bg-[var(--color-accent)] text-black">
                    4
                  </span>
                  Review
                </div>
              )}
            </div>

            <div className="p-5 sm:p-6">
              {step === 1 && (
                <>
                  <Calendar />
                  <Button className="w-full mt-4" onClick={() => setStep(2)}>
                    Continue <ArrowRight className="h-4 w-4" />
                  </Button>
                </>
              )}
              {step === 2 && (
                <>
                  <TimeGrid />
                  <div className="flex gap-2 mt-4">
                    <Button variant="outline" onClick={() => setStep(1)}>
                      <ArrowLeft className="h-4 w-4" />
                      Back
                    </Button>
                    <Button className="flex-1" onClick={() => setStep(3)}>
                      Continue <ArrowRight className="h-4 w-4" />
                    </Button>
                  </div>
                </>
              )}
              {step === 3 && (
                <>
                  <DetailsForm />
                  <div className="flex gap-2 mt-4">
                    <Button variant="outline" onClick={() => setStep(2)}>
                      <ArrowLeft className="h-4 w-4" />
                      Back
                    </Button>
                    <Button className="flex-1" onClick={() => setStep(4)}>
                      Review <ArrowRight className="h-4 w-4" />
                    </Button>
                  </div>
                </>
              )}
              {step === 4 && (
                <>
                  <Review />
                  <Button className="w-full mt-4" size="lg" onClick={handleConfirm}>
                    Confirm & Pay
                  </Button>
                  <div className="flex items-center justify-center gap-1.5 text-[10px] text-[var(--color-ink4)] mt-2.5 font-mono-jet tracking-wider">
                    <Lock className="h-3 w-3" /> SECURED VIA PAYMONGO
                  </div>
                  <Button variant="outline" className="w-full mt-2" onClick={() => setStep(3)}>
                    <ArrowLeft className="h-3.5 w-3.5" />
                    Edit
                  </Button>
                </>
              )}
            </div>
          </div>

          <div className="space-y-3">
            <SummaryCard />
            <div
              className="bg-[var(--color-card)] border border-[var(--color-line)] rounded-2xl p-4"
              style={{ boxShadow: "var(--shadow-soft)" }}
            >
              {[
                {
                  icon: <CheckCircle2 className="h-4 w-4 text-[var(--color-accent)]" />,
                  title: "Instant confirmation",
                  desc: "No waiting for replies",
                },
                {
                  icon: <RefreshCw className="h-4 w-4 text-[var(--color-accent)]" />,
                  title: "Free cancellation",
                  desc: "Cancel up to 2 hours before",
                },
                {
                  icon: <ShieldCheck className="h-4 w-4 text-[var(--color-accent)]" />,
                  title: "Secure payment",
                  desc: "256-bit encryption via PayMongo",
                },
              ].map((p, i, arr) => (
                <div
                  key={p.title}
                  className={cn(
                    "flex items-start gap-2.5 py-2.5",
                    i < arr.length - 1 && "border-b border-[var(--color-line)]",
                    i === 0 && "pt-0",
                    i === arr.length - 1 && "pb-0"
                  )}
                >
                  <div className="flex-shrink-0 mt-0.5">{p.icon}</div>
                  <div>
                    <div className="text-xs font-bold text-[var(--color-ink)] tracking-tight">
                      {p.title}
                    </div>
                    <div className="text-[10px] text-[var(--color-ink4)] mt-0.5">{p.desc}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function sleep(ms: number) {
  return new Promise<void>((res) => setTimeout(res, ms));
}
