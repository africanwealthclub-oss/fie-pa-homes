"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { loadBookings, type Booking } from "@/lib/bookings";
import { LISTINGS, pexels } from "@/lib/data";
import { clearSession, loadSession, saveSession } from "@/lib/session";
import { loadAlerts, loadSaved, toggleSaved, type PropertyAlert } from "@/lib/saved";
import { LogoMark } from "@/components/Logo";

const DEMO_EMAIL = "demo@fie-pa-homes.com";
const DEMO_PASS = "demo123";

export default function CustomerClient() {
  const [authed, setAuthed] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [saved, setSaved] = useState<string[]>([]);
  const [alerts, setAlerts] = useState<PropertyAlert[]>([]);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    // Session survives reloads/navigation (F1): restore it before deciding
    // whether to show the sign-in form.
    const s = loadSession("customer");
    if (s) setAuthed(true);
    setBookings(loadBookings());
    setSaved(loadSaved());
    setAlerts(loadAlerts());
    setLoaded(true);
  }, []);

  const signIn = () => {
    saveSession(DEMO_EMAIL, "customer");
    setAuthed(true);
  };

  const savedListings = LISTINGS.filter((l) => saved.includes(l.id));

  if (!authed) {
    return (
      <div className="mx-auto flex max-w-md flex-col items-center px-4 py-16 sm:px-6">
        <LogoMark size={56} />
        <h1 className="mt-4 font-display text-3xl">My Fie Pa account</h1>
        <p className="mt-2 text-center text-muted">
          Sign in to see your saved homes, viewings and property alerts. Demo login below — no
          real account needed.
        </p>
        <form
          className="mt-6 w-full rounded-2xl border border-border bg-white p-6 shadow-sm"
          onSubmit={(e) => {
            e.preventDefault();
            if (email.trim().toLowerCase() === DEMO_EMAIL && password === DEMO_PASS) {
              signIn();
            } else {
              setError("Email or password incorrect.");
            }
          }}
        >
          <div className="rounded-xl bg-cream px-4 py-3 text-sm">
            <p className="font-semibold">Demo login</p>
            <p className="mt-0.5">
              Email: <code className="font-semibold">{DEMO_EMAIL}</code>
            </p>
            <p>
              Password: <code className="font-semibold">{DEMO_PASS}</code>
            </p>
          </div>
          <div className="mt-4">
            <label htmlFor="cust-email" className="text-sm font-semibold">
              Email
            </label>
            <input
              id="cust-email"
              type="email"
              autoComplete="username"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder={DEMO_EMAIL}
              className="mt-1 w-full rounded-xl border border-border px-3.5 py-3 text-[15px] outline-none focus:border-brand focus:ring-2 focus:ring-brand/20"
            />
          </div>
          <div className="mt-3">
            <label htmlFor="cust-pass" className="text-sm font-semibold">
              Password
            </label>
            <input
              id="cust-pass"
              type="password"
              autoComplete="current-password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="demo123"
              className="mt-1 w-full rounded-xl border border-border px-3.5 py-3 text-[15px] outline-none focus:border-brand focus:ring-2 focus:ring-brand/20"
            />
          </div>
          {error && (
            <p role="alert" className="mt-3 rounded-xl bg-red-50 px-3.5 py-2.5 text-sm font-medium text-red-700">
              {error}
            </p>
          )}
          <button
            type="submit"
            className="mt-4 w-full rounded-full bg-brand py-3 text-[15px] font-semibold text-white hover:bg-brand-dark"
          >
            Sign in
          </button>
          <button
            type="button"
            onClick={() => {
              setEmail(DEMO_EMAIL);
              setPassword(DEMO_PASS);
              signIn();
            }}
            className="mt-3 w-full rounded-full border border-border py-3 text-[15px] font-semibold hover:bg-cream"
          >
            One-click demo sign in
          </button>
        </form>
        <Link href="/" className="mt-4 text-sm font-semibold text-brand hover:underline">
          ← Back to the public site
        </Link>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-4xl px-4 py-10 sm:px-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="font-display text-3xl sm:text-4xl">My homes</h1>
          <p className="mt-2 text-muted">
            Saved homes, viewings and alerts on this device. Signed in as {DEMO_EMAIL}.
          </p>
        </div>
        <button
          onClick={() => {
            clearSession("customer");
            setAuthed(false);
          }}
          className="text-sm font-semibold text-brand hover:underline"
        >
          Sign out
        </button>
      </div>

      {/* Saved homes */}
      <section className="mt-10" aria-labelledby="saved-h">
        <h2 id="saved-h" className="font-display text-2xl">Saved homes</h2>
        {!loaded ? (
          <p className="mt-4 text-muted">Loading…</p>
        ) : savedListings.length === 0 ? (
          <div className="mt-4 rounded-2xl border border-border bg-cream p-6">
            <p className="font-bold">No saved homes yet</p>
            <p className="mt-1 text-sm text-muted">
              Tap the heart on any listing to save it here.
            </p>
            <Link
              href="/listings"
              className="mt-4 inline-block rounded-full bg-brand px-6 py-2.5 text-sm font-semibold text-white hover:bg-brand-dark"
            >
              Browse listings →
            </Link>
          </div>
        ) : (
          <ul className="mt-4 space-y-4">
            {savedListings.map((l) => (
              <li key={l.id} className="flex gap-4 rounded-2xl border border-border bg-white p-4 sm:p-5">
                <img
                  src={pexels(Number(l.photo), 300)}
                  alt=""
                  className="hidden h-24 w-32 shrink-0 rounded-xl object-cover sm:block"
                />
                <div className="min-w-0 flex-1">
                  <Link
                    href={`/listings/${l.id}`}
                    className="font-bold hover:text-brand hover:underline"
                  >
                    {l.title}
                  </Link>
                  <p className="mt-1 text-sm text-muted">
                    {l.area}, Accra · {l.beds > 0 ? `${l.beds} beds · ` : ""}
                    {l.sizeSqm.toLocaleString()} m²
                  </p>
                </div>
                <button
                  onClick={() => setSaved(toggleSaved(l.id))}
                  className="h-fit shrink-0 rounded-full border border-border px-4 py-2 text-sm font-semibold hover:bg-cream"
                >
                  Remove
                </button>
              </li>
            ))}
          </ul>
        )}
      </section>

      {/* Viewings */}
      <section className="mt-10" aria-labelledby="viewings-h">
        <h2 id="viewings-h" className="font-display text-2xl">My viewings</h2>
        <p className="mt-1 text-sm text-muted">
          Viewings you requested on this device. The agent confirms each one by phone or WhatsApp.
        </p>
        {!loaded ? (
          <p className="mt-4 text-muted">Loading…</p>
        ) : bookings.length === 0 ? (
          <div className="mt-4 rounded-2xl border border-border bg-cream p-6">
            <p className="font-bold">No viewings yet</p>
            <p className="mt-1 text-sm text-muted">
              Find a home you like and tap “Book a viewing” — it will show up here.
            </p>
            <Link
              href="/listings"
              className="mt-4 inline-block rounded-full bg-brand px-6 py-2.5 text-sm font-semibold text-white hover:bg-brand-dark"
            >
              Browse listings →
            </Link>
          </div>
        ) : (
          <ul className="mt-4 space-y-4">
            {bookings.map((b) => {
              const listing = LISTINGS.find((l) => l.id === b.listingId);
              return (
                <li key={b.ref} className="flex gap-4 rounded-2xl border border-border bg-white p-4 sm:p-5">
                  {listing && (
                    <img
                      src={pexels(Number(listing.photo), 300)}
                      alt=""
                      className="hidden h-24 w-32 shrink-0 rounded-xl object-cover sm:block"
                    />
                  )}
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <Link
                        href={`/listings/${b.listingId}`}
                        className="font-bold hover:text-brand hover:underline"
                      >
                        {b.listingTitle}
                      </Link>
                      <span
                        className={`rounded-full px-3 py-1 text-xs font-bold ${
                          b.status === "Confirmed"
                            ? "bg-success-bg text-success"
                            : "bg-warning-bg text-warning"
                        }`}
                      >
                        {b.status}
                      </span>
                    </div>
                    <p className="mt-1 text-sm text-muted">
                      {b.date} at {b.time} · {b.agent}
                    </p>
                    <p className="mt-1 text-sm text-muted">
                      Ref {b.ref} · Booked as {b.name} ({b.phone})
                    </p>
                  </div>
                </li>
              );
            })}
          </ul>
        )}
      </section>

      {/* Property alerts */}
      <section className="mt-10" aria-labelledby="alerts-h">
        <h2 id="alerts-h" className="font-display text-2xl">Property alerts</h2>
        {alerts.length === 0 ? (
          <p className="mt-2 text-sm text-muted">
            No alerts yet — sign up from the homepage and they will appear here.
          </p>
        ) : (
          <ul className="mt-4 space-y-3">
            {alerts.map((a) => (
              <li key={a.id} className="rounded-2xl border border-border bg-white p-4 text-sm">
                <span className="font-semibold">{a.email}</span>
                <span className="text-muted"> · {a.area} · since {a.createdAt.slice(0, 10)}</span>
              </li>
            ))}
          </ul>
        )}
      </section>

      <div className="mt-10 rounded-2xl bg-cream p-6">
        <h2 className="font-display text-xl">Need to change a viewing?</h2>
        <p className="mt-1 text-[15px] text-muted">
          Call or WhatsApp the agency on{" "}
          <a href="tel:+233240000001" className="font-semibold text-brand hover:underline">
            +233 24 000 0001
          </a>{" "}
          and quote your reference — we move viewings free of charge.
        </p>
      </div>
    </div>
  );
}
