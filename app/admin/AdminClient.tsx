"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { loadBookings, saveBookings, seedBookings, updateBookingStatus, type Booking } from "@/lib/bookings";
import { clearSession, loadSession, saveSession } from "@/lib/session";
import { LISTINGS, agentById } from "@/lib/data";
import { LogoMark } from "@/components/Logo";

const DEMO_EMAIL = "demo@fie-pa-homes.com";
const DEMO_PASS = "demo123";

const NAV = ["Dashboard", "Listings", "Viewings", "Agents", "Messages", "Settings"];

export default function AdminClient() {
  const [authed, setAuthed] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [activeNav, setActiveNav] = useState("Dashboard");

  useEffect(() => {
    // Session survives reloads/navigation (F1).
    const s = loadSession("admin");
    if (s) setAuthed(true);
    // Single source of truth (F2): seed bookings are persisted to localStorage
    // the first time, so /customer reads exactly what /admin shows.
    const stored = loadBookings();
    setBookings(stored.length > 0 ? stored : saveBookings(seedBookings()));
  }, []);

  const signIn = () => {
    saveSession(DEMO_EMAIL, "admin");
    setAuthed(true);
  };

  const today = new Date().toLocaleDateString("en-GB", {
    weekday: "long",
    day: "numeric",
    month: "short",
    year: "numeric",
  });

  const stats = useMemo(() => {
    const confirmed = bookings.filter((b) => b.status === "Confirmed").length;
    const pending = bookings.filter((b) => b.status === "Pending").length;
    return [
      { big: String(LISTINGS.length), small: "Listings in this demo", delta: "12 homes, 4 agents" },
      { big: String(bookings.length), small: "Viewings booked", delta: `${confirmed} confirmed` },
      { big: String(pending), small: "Awaiting confirmation", delta: "Reply within the hour" },
      { big: String(confirmed), small: "Confirmed viewings", delta: "Out of all bookings" },
    ];
  }, [bookings]);

  const confirmedCount = bookings.filter((b) => b.status === "Confirmed").length;
  const pendingCount = bookings.filter((b) => b.status === "Pending").length;
  const maxStatus = Math.max(confirmedCount, pendingCount, 1);

  // Confirm writes through to the shared localStorage store (F2) so the
  // customer page reads the same status after a reload.
  const confirm = (ref: string) =>
    setBookings(updateBookingStatus(ref, "Confirmed"));

  if (!authed) {
    return (
      <div className="mx-auto flex max-w-md flex-col items-center px-4 py-16 sm:px-6">
        <LogoMark size={56} />
        <h1 className="mt-4 font-display text-3xl">Agent sign in</h1>
        <p className="mt-2 text-center text-muted">
          Fie Pa Homes admin demo. Use the demo login below — no real account needed.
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
            <label htmlFor="admin-email" className="text-sm font-semibold">
              Email
            </label>
            <input
              id="admin-email"
              type="email"
              autoComplete="username"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder={DEMO_EMAIL}
              className="mt-1 w-full rounded-xl border border-border px-3.5 py-3 text-[15px] outline-none focus:border-brand focus:ring-2 focus:ring-brand/20"
            />
          </div>
          <div className="mt-3">
            <label htmlFor="admin-pass" className="text-sm font-semibold">
              Password
            </label>
            <input
              id="admin-pass"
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
    <div className="flex min-h-[80vh] bg-cream">
      {/* Sidebar */}
      <aside className="hidden w-60 shrink-0 bg-brand-dark p-5 text-white md:block">
        <div className="flex items-center gap-3">
          <span className="inline-flex h-10 w-10 items-center justify-center rounded-[10px] bg-gold font-display text-base font-bold text-ink">
            FP
          </span>
          <span className="text-[17px] font-bold">Fie Pa — Admin</span>
        </div>
        <nav className="mt-8 space-y-1.5" aria-label="Admin">
          {NAV.map((n) => (
            <button
              key={n}
              onClick={() => setActiveNav(n)}
              aria-current={activeNav === n ? "page" : undefined}
              className={`block w-full rounded-xl px-3.5 py-2.5 text-left text-[15px] ${
                activeNav === n ? "bg-brand font-semibold" : "hover:bg-white/10"
              }`}
            >
              {n}
            </button>
          ))}
        </nav>
        <p className="mt-8 text-xs leading-relaxed text-white/60">
          Signed in as demo@fie-pa-homes.com
          <br />
          SAMPLE DEMO — data is stored in this browser only.
        </p>
        <button
          onClick={() => {
            clearSession("admin");
            setAuthed(false);
          }}
          className="mt-4 text-sm font-semibold text-gold-soft hover:underline"
        >
          Sign out
        </button>
      </aside>

      {/* Main */}
      <div className="flex-1 p-5 sm:p-8">
        <h1 className="font-display text-2xl sm:text-3xl">Dashboard · {today}</h1>
        <p className="mt-1 text-sm text-muted">
          Viewings booked through the public site appear here instantly (same browser).
        </p>

        <div className="mt-6 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {stats.map((s) => (
            <div key={s.small} className="rounded-2xl bg-white p-5 shadow-sm">
              <p className="font-display text-[28px] tabular-nums text-brand">{s.big}</p>
              <p className="text-sm text-muted">{s.small}</p>
              <p className="mt-1 text-[13px] font-semibold text-brand">{s.delta}</p>
            </div>
          ))}
        </div>

        {/* Status chart — real counts only, with a table fallback */}
        <div className="mt-6 rounded-2xl bg-white p-6 shadow-sm">
          <h2 className="text-[17px] font-bold">Viewings by status</h2>
          <p className="mt-1 text-sm text-muted">
            {bookings.length} viewing {bookings.length === 1 ? "booking" : "bookings"} in this
            browser — {confirmedCount} confirmed, {pendingCount} pending.
          </p>
          <div className="mt-5 space-y-4">
            {[
              { label: "Confirmed", value: confirmedCount, cls: "bg-success" },
              { label: "Pending", value: pendingCount, cls: "bg-gold" },
            ].map((row) => (
              <div key={row.label}>
                <div className="flex justify-between text-sm">
                  <span className="font-semibold">{row.label}</span>
                  <span className="font-bold tabular-nums text-brand">{row.value}</span>
                </div>
                <div className="mt-1.5 h-3 overflow-hidden rounded-full bg-field">
                  <div
                    className={`h-full rounded-full ${row.cls}`}
                    style={{ width: `${(row.value / maxStatus) * 100}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Listings table */}
        <div className="mt-6 overflow-hidden rounded-2xl bg-white shadow-sm">
          <h2 className="border-b border-border px-5 py-4 text-[17px] font-bold">
            Listings ({LISTINGS.length})
          </h2>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[640px] text-left text-sm">
              <thead>
                <tr className="bg-cream text-muted">
                  <th scope="col" className="px-5 py-3 font-bold">Property</th>
                  <th scope="col" className="px-5 py-3 font-bold">Area</th>
                  <th scope="col" className="px-5 py-3 font-bold">Price (GH₵)</th>
                  <th scope="col" className="px-5 py-3 font-bold">Status</th>
                  <th scope="col" className="px-5 py-3 font-bold">Agent</th>
                </tr>
              </thead>
              <tbody>
                {LISTINGS.map((l) => (
                  <tr key={l.id} className="border-t border-border">
                    <td className="px-5 py-3.5">
                      <Link href={`/listings/${l.id}`} className="font-semibold hover:text-brand hover:underline">
                        {l.title}
                      </Link>
                    </td>
                    <td className="px-5 py-3.5">{l.area}</td>
                    <td className="px-5 py-3.5 tabular-nums">{l.price.toLocaleString("en-GH")}</td>
                    <td className="px-5 py-3.5">
                      {l.status === "sale" ? "For Sale" : l.status === "rent" ? "For Rent" : "Short Stay"}
                    </td>
                    <td className="px-5 py-3.5">{agentById(l.agentId).name}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Upcoming viewings */}
        <div className="mt-6 overflow-hidden rounded-2xl bg-white shadow-sm">
          <h2 className="border-b border-border px-5 py-4 text-[17px] font-bold">
            Upcoming viewings
          </h2>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[640px] text-left text-sm">
              <thead>
                <tr className="bg-cream text-muted">
                  <th scope="col" className="px-5 py-3 font-bold">Property</th>
                  <th scope="col" className="px-5 py-3 font-bold">Client</th>
                  <th scope="col" className="px-5 py-3 font-bold">Date &amp; time</th>
                  <th scope="col" className="px-5 py-3 font-bold">Agent</th>
                  <th scope="col" className="px-5 py-3 font-bold">Status</th>
                  <th scope="col" className="px-5 py-3 font-bold"><span className="sr-only">Actions</span></th>
                </tr>
              </thead>
              <tbody>
                {bookings.map((b) => (
                  <tr key={b.ref} className="border-t border-border">
                    <td className="px-5 py-3.5">
                      <Link href={`/listings/${b.listingId}`} className="font-semibold hover:text-brand hover:underline">
                        {b.listingTitle}
                      </Link>
                      <p className="text-xs text-muted">{b.ref}</p>
                    </td>
                    <td className="px-5 py-3.5">
                      {b.name}
                      <p className="text-xs text-muted">{b.phone}</p>
                    </td>
                    <td className="px-5 py-3.5">
                      {b.date} · {b.time}
                    </td>
                    <td className="px-5 py-3.5">{b.agent}</td>
                    <td className="px-5 py-3.5">
                      <span
                        className={`rounded-full px-3 py-1 text-xs font-bold ${
                          b.status === "Confirmed"
                            ? "bg-success-bg text-success"
                            : "bg-warning-bg text-warning"
                        }`}
                      >
                        {b.status}
                      </span>
                    </td>
                    <td className="px-5 py-3.5">
                      {b.status === "Pending" && (
                        <button
                          onClick={() => confirm(b.ref)}
                          className="rounded-full bg-brand px-3.5 py-1.5 text-xs font-bold text-white hover:bg-brand-dark"
                        >
                          Confirm
                        </button>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
