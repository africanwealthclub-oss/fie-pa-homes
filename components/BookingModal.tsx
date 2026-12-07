"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import {
  TIME_SLOTS,
  nextDays,
  saveBooking,
  takenSlots,
  type Booking,
} from "@/lib/bookings";
import { agentById, pexels, priceLabel, type Listing } from "@/lib/data";

/** Book-a-viewing as a popup modal overlay — never a separate page.
 *  Closes on Esc, backdrop click and the close button; traps focus;
 *  full-screen sheet on mobile. */
export default function BookingModal({
  listing,
  open,
  onClose,
}: {
  listing: Listing;
  open: boolean;
  onClose: () => void;
}) {
  const agent = agentById(listing.agentId);
  const days = useMemo(() => nextDays(14), []);
  const [date, setDate] = useState(days[0].iso);
  const [time, setTime] = useState<string | null>(null);
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");
  const [done, setDone] = useState<Booking | null>(null);
  const dialogRef = useRef<HTMLDivElement>(null);
  const firstFieldRef = useRef<HTMLInputElement>(null);

  const taken = useMemo(
    () => (open ? takenSlots(listing.id, date) : []),
    [open, listing.id, date]
  );

  // Esc to close, Tab focus trap, body scroll lock while open
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose();
        return;
      }
      if (e.key !== "Tab" || !dialogRef.current) return;
      const focusable = Array.from(
        dialogRef.current.querySelectorAll<HTMLElement>(
          "button:not([disabled]), input, select, textarea, a[href]"
        )
      ).filter((el) => el.offsetParent !== null);
      if (focusable.length === 0) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open, onClose]);

  // Focus the first field when the modal opens
  useEffect(() => {
    if (open && !done) {
      const t = setTimeout(() => firstFieldRef.current?.focus(), 60);
      return () => clearTimeout(t);
    }
  }, [open, done]);

  if (!open) return null;

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!time) {
      setError("Please pick a time slot.");
      return;
    }
    if (!name.trim() || !phone.trim()) {
      setError("Please add your name and phone number so the agent can confirm.");
      return;
    }
    const ref = `FP-${Math.floor(1000 + Math.random() * 9000)}`;
    const booking: Booking = {
      ref,
      listingId: listing.id,
      listingTitle: `${listing.beds > 0 ? `${listing.beds}-bed ${listing.type.toLowerCase()} · ` : ""}${listing.area}`,
      area: listing.area,
      date,
      time,
      name: name.trim(),
      phone: phone.trim(),
      email: email.trim(),
      agent: agent.name,
      status: "Pending",
      createdAt: new Date().toISOString(),
    };
    saveBooking(booking);
    setDone(booking);
  };

  const close = () => {
    setDone(null);
    setTime(null);
    setError("");
    onClose();
  };

  const dateLabel = days.find((d) => d.iso === date)?.label ?? date;

  return (
    <div
      className="fade-in fixed inset-0 z-50 flex items-end justify-center bg-ink/60 backdrop-blur-[2px] sm:items-center sm:p-6"
      role="presentation"
      onClick={(e) => {
        if (e.target === e.currentTarget) close();
      }}
    >
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="book-viewing-title"
        className="modal-in max-h-[92vh] w-full max-w-lg overflow-y-auto rounded-t-3xl bg-white shadow-2xl sm:rounded-3xl"
      >
        {done ? (
          <div className="p-6 sm:p-8">
            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-brand text-2xl text-white" aria-hidden="true">
              ✓
            </div>
            <h2 id="book-viewing-title" className="mt-4 font-display text-2xl">
              Viewing requested
            </h2>
            <p className="mt-2 text-[15px] leading-relaxed text-muted">
              Thanks, {done.name}. {agent.name} will call {done.phone} to confirm your viewing
              of the {done.listingTitle.toLowerCase()}.
            </p>
            <dl className="mt-5 space-y-2 rounded-2xl bg-cream p-4 text-[15px]">
              <div className="flex justify-between gap-4">
                <dt className="text-muted">Reference</dt>
                <dd className="font-bold">{done.ref}</dd>
              </div>
              <div className="flex justify-between gap-4">
                <dt className="text-muted">Property</dt>
                <dd className="text-right font-semibold">{done.listingTitle}</dd>
              </div>
              <div className="flex justify-between gap-4">
                <dt className="text-muted">When</dt>
                <dd className="font-semibold">
                  {dateLabel} at {done.time}
                </dd>
              </div>
              <div className="flex justify-between gap-4">
                <dt className="text-muted">Agent</dt>
                <dd className="font-semibold">{done.agent}</dd>
              </div>
            </dl>
            <div className="mt-5 flex gap-3">
              <a
                href="/customer"
                className="flex-1 rounded-full bg-brand py-3 text-center text-[15px] font-semibold text-white hover:bg-brand-dark"
              >
                See my viewings
              </a>
              <button
                onClick={close}
                className="flex-1 rounded-full border border-border py-3 text-[15px] font-semibold hover:bg-cream"
              >
                Done
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={submit} className="p-6 sm:p-8">
            <div className="flex items-start justify-between gap-4">
              <div>
                <h2 id="book-viewing-title" className="font-display text-2xl">
                  Book a viewing
                </h2>
                <p className="mt-1 text-sm text-muted">
                  {listing.title} — {priceLabel(listing)}
                </p>
              </div>
              <button
                type="button"
                onClick={close}
                aria-label="Close"
                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-border text-lg hover:bg-cream"
              >
                ×
              </button>
            </div>

            <div className="mt-5 flex items-center gap-3 rounded-2xl bg-cream p-3">
              <img
                src={pexels(Number(agent.photo), 100)}
                alt={agent.name}
                className="h-11 w-11 rounded-full object-cover"
              />
              <div className="text-sm">
                <p className="font-semibold">{agent.name}</p>
                <p className="text-muted">
                  {agent.role} · {agent.phone}
                </p>
              </div>
            </div>

            <fieldset className="mt-6">
              <legend className="text-sm font-semibold">Pick a day</legend>
              <div className="mt-2 flex gap-2 overflow-x-auto pb-1" role="radiogroup" aria-label="Viewing day">
                {days.map((d) => (
                  <button
                    key={d.iso}
                    type="button"
                    role="radio"
                    aria-checked={date === d.iso}
                    onClick={() => {
                      setDate(d.iso);
                      setTime(null);
                    }}
                    className={`shrink-0 rounded-xl border px-3 py-2 text-sm font-semibold ${
                      date === d.iso
                        ? "border-brand bg-brand text-white"
                        : "border-border bg-white hover:border-brand"
                    }`}
                  >
                    {d.label}
                  </button>
                ))}
              </div>
            </fieldset>

            <fieldset className="mt-5">
              <legend className="text-sm font-semibold">Pick a time</legend>
              <div className="mt-2 grid grid-cols-4 gap-2" role="radiogroup" aria-label="Viewing time">
                {TIME_SLOTS.map((t) => {
                  const isTaken = taken.includes(t);
                  return (
                    <button
                      key={t}
                      type="button"
                      role="radio"
                      aria-checked={time === t}
                      disabled={isTaken}
                      onClick={() => setTime(t)}
                      className={`rounded-xl border py-2.5 text-sm font-semibold ${
                        isTaken
                          ? "cursor-not-allowed border-border bg-field text-muted/50 line-through"
                          : time === t
                            ? "border-brand bg-brand text-white"
                            : "border-border bg-white hover:border-brand"
                      }`}
                    >
                      {t}
                    </button>
                  );
                })}
              </div>
              <p className="mt-1.5 text-xs text-muted">Greyed-out slots are already booked.</p>
            </fieldset>

            <div className="mt-5 space-y-3">
              <div>
                <label htmlFor="bv-name" className="text-sm font-semibold">
                  Your name
                </label>
                <input
                  ref={firstFieldRef}
                  id="bv-name"
                  type="text"
                  autoComplete="name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g. Ama Serwaa"
                  className="mt-1 w-full rounded-xl border border-border px-3.5 py-3 text-[15px] outline-none focus:border-brand focus:ring-2 focus:ring-brand/20"
                />
              </div>
              <div>
                <label htmlFor="bv-phone" className="text-sm font-semibold">
                  Phone (WhatsApp)
                </label>
                <input
                  id="bv-phone"
                  type="tel"
                  autoComplete="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="+233 …"
                  className="mt-1 w-full rounded-xl border border-border px-3.5 py-3 text-[15px] outline-none focus:border-brand focus:ring-2 focus:ring-brand/20"
                />
              </div>
              <div>
                <label htmlFor="bv-email" className="text-sm font-semibold">
                  Email <span className="font-normal text-muted">(optional)</span>
                </label>
                <input
                  id="bv-email"
                  type="email"
                  autoComplete="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  className="mt-1 w-full rounded-xl border border-border px-3.5 py-3 text-[15px] outline-none focus:border-brand focus:ring-2 focus:ring-brand/20"
                />
              </div>
            </div>

            {error && (
              <p role="alert" className="mt-4 rounded-xl bg-red-50 px-3.5 py-2.5 text-sm font-medium text-red-700">
                {error}
              </p>
            )}

            <button
              type="submit"
              className="mt-5 w-full rounded-full bg-gold py-3.5 text-[15px] font-bold text-ink transition hover:brightness-95 active:scale-[0.97]"
            >
              Request viewing{time ? ` — ${dateLabel} at ${time}` : ""}
            </button>
            <p className="mt-3 text-center text-xs leading-relaxed text-muted">
              The agent confirms by phone or WhatsApp. No payment is taken here — this is a
              demo, and no real booking is made.
            </p>
          </form>
        )}
      </div>
    </div>
  );
}
