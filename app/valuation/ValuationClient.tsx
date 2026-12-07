"use client";

import { useMemo, useState } from "react";
import MortgageCalculator from "@\/components/MortgageCalculator";
import Reveal from "@\/components/Reveal";
import { AREAS, formatGHS } from "@\/lib/data";

/** Rough area guide prices (GH₵ per m², sale) — illustrative demo figures. */
const AREA_RATE: Record<string, number> = {
  "East Legon": 9200,
  "Airport Residential": 10500,
  Osu: 7800,
  Dzorwulu: 6900,
  Spintex: 5400,
  Adjiringanor: 6100,
  "Tse Addo": 4800,
};

export default function ValuationClient() {
  const [area, setArea] = useState("East Legon");
  const [type, setType] = useState("House");
  const [beds, setBeds] = useState(3);
  const [size, setSize] = useState(240);
  const [condition, setCondition] = useState("Good");
  const [result, setResult] = useState<number | null>(null);
  const [listed, setListed] = useState(false);

  const estimate = useMemo(() => {
    const base = (AREA_RATE[area] ?? 6000) * size;
    const bedAdj = 1 + (beds - 3) * 0.08;
    const condAdj = condition === "Excellent" ? 1.1 : condition === "Needs work" ? 0.85 : 1;
    const typeAdj = type === "Apartment" ? 0.9 : type === "Land" ? 0.55 : 1;
    return Math.round((base * bedAdj * condAdj * typeAdj) / 10000) * 10000;
  }, [area, type, beds, size, condition]);

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6">
      <Reveal>
        <h1 className="font-display text-3xl font-bold sm:text-4xl">
          Valuation, mortgage &amp; listing
        </h1>
        <p className="mt-2 max-w-2xl text-muted">
          Three tools in one place — for buyers working out what they can afford, sellers
          checking a price, and owners who want to list.
        </p>
      </Reveal>

      <div className="mt-8 grid gap-6 lg:grid-cols-2">
        {/* Valuation */}
        <Reveal>
          <section className="h-full rounded-2xl border border-border bg-white p-6 sm:p-8" aria-labelledby="val-h">
            <h2 id="val-h" className="font-display text-2xl font-bold text-brand">
              What&apos;s your home worth?
            </h2>
            <p className="mt-1 text-sm text-muted">
              Free instant estimate from recent sales in your area. An agent follows up with a
              proper valuation — this is a guide, not a promise.
            </p>
            <div className="mt-5 space-y-4 text-[15px]">
              <div>
                <label htmlFor="v-area" className="text-sm font-semibold">
                  Area
                </label>
                <select
                  id="v-area"
                  value={area}
                  onChange={(e) => setArea(e.target.value)}
                  className="mt-1 w-full rounded-xl border border-border px-3 py-2.5 outline-none focus:border-brand"
                >
                  {AREAS.map((a) => (
                    <option key={a.name} value={a.name}>
                      {a.name}
                    </option>
                  ))}
                </select>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label htmlFor="v-type" className="text-sm font-semibold">
                    Type
                  </label>
                  <select
                    id="v-type"
                    value={type}
                    onChange={(e) => setType(e.target.value)}
                    className="mt-1 w-full rounded-xl border border-border px-3 py-2.5 outline-none focus:border-brand"
                  >
                    {["House", "Apartment", "Townhouse", "Land"].map((t) => (
                      <option key={t} value={t}>
                        {t}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label htmlFor="v-beds" className="text-sm font-semibold">
                    Bedrooms
                  </label>
                  <select
                    id="v-beds"
                    value={beds}
                    onChange={(e) => setBeds(Number(e.target.value))}
                    className="mt-1 w-full rounded-xl border border-border px-3 py-2.5 outline-none focus:border-brand"
                  >
                    {[1, 2, 3, 4, 5, 6].map((b) => (
                      <option key={b} value={b}>
                        {b}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
              <div>
                <label htmlFor="v-size" className="flex justify-between text-sm font-semibold">
                  <span>Size</span>
                  <span className="text-brand">{size} m²</span>
                </label>
                <input
                  id="v-size"
                  type="range"
                  min={50}
                  max={900}
                  step={10}
                  value={size}
                  onChange={(e) => setSize(Number(e.target.value))}
                  className="mt-2 w-full accent-brand"
                />
              </div>
              <div>
                <label htmlFor="v-cond" className="text-sm font-semibold">
                  Condition
                </label>
                <select
                  id="v-cond"
                  value={condition}
                  onChange={(e) => setCondition(e.target.value)}
                  className="mt-1 w-full rounded-xl border border-border px-3 py-2.5 outline-none focus:border-brand"
                >
                  {["Needs work", "Good", "Excellent"].map((c) => (
                    <option key={c} value={c}>
                      {c}
                    </option>
                  ))}
                </select>
              </div>
              <button
                onClick={() => setResult(estimate)}
                className="w-full rounded-full bg-brand py-3 text-[15px] font-semibold text-white hover:bg-brand-dark"
              >
                Get my estimate
              </button>
              {result !== null && (
                <div className="rounded-xl bg-cream p-4" role="status">
                  <p className="text-sm text-muted">Estimated value</p>
                  <p className="font-display text-3xl font-bold text-brand">
                    {formatGHS(result)}
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-muted">
                    Range {formatGHS(Math.round(result * 0.92))} –{" "}
                    {formatGHS(Math.round(result * 1.08))}, based on {area} sales. An agent can
                    value the property properly, free, within 48 hours.
                  </p>
                </div>
              )}
            </div>
          </section>
        </Reveal>

        {/* Mortgage */}
        <Reveal delay={90}>
          <section id="mortgage" className="h-full scroll-mt-32 rounded-2xl border border-border bg-white p-6 sm:p-8" aria-labelledby="mc-h">
            <h2 id="mc-h" className="font-display text-2xl font-bold text-brand">
              Mortgage calculator
            </h2>
            <p className="mt-1 text-sm text-muted">
              Work out monthly repayments on a Ghana cedi mortgage before you offer.
            </p>
            <div className="mt-4">
              <MortgageCalculator compact />
            </div>
          </section>
        </Reveal>
      </div>

      {/* List your property */}
      <Reveal className="mt-6">
        <section id="list" className="scroll-mt-32 rounded-2xl bg-brand-dark p-6 text-white sm:p-8" aria-labelledby="list-h">
          <h2 id="list-h" className="font-display text-2xl font-bold">
            List your property with Fie Pa
          </h2>
          <p className="mt-1 max-w-2xl text-[15px] text-white/75">
            Owners: tell us about the property and an agent will call you back to arrange
            photos and a valuation. No upfront fee in this demo.
          </p>
          {listed ? (
            <p className="mt-5 rounded-xl bg-white/10 px-4 py-3 font-semibold" role="status">
              Thanks — your listing request is in (demo). An agent will call you back.
            </p>
          ) : (
            <form
              className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-4"
              onSubmit={(e) => {
                e.preventDefault();
                setListed(true);
              }}
            >
              <label className="block">
                <span className="sr-only">Your name</span>
                <input
                  required
                  placeholder="Your name"
                  className="w-full rounded-xl border border-white/20 bg-white/10 px-4 py-3 text-[15px] text-white outline-none placeholder:text-white/60 focus:border-gold"
                />
              </label>
              <label className="block">
                <span className="sr-only">Phone</span>
                <input
                  required
                  type="tel"
                  placeholder="Phone (WhatsApp)"
                  className="w-full rounded-xl border border-white/20 bg-white/10 px-4 py-3 text-[15px] text-white outline-none placeholder:text-white/60 focus:border-gold"
                />
              </label>
              <label className="block">
                <span className="sr-only">Area</span>
                <select
                  aria-label="Area of your property"
                  className="w-full rounded-xl border border-white/20 bg-white/10 px-4 py-3 text-[15px] text-white outline-none focus:border-gold [&>option]:text-ink"
                >
                  {AREAS.map((a) => (
                    <option key={a.name} value={a.name}>
                      {a.name}
                    </option>
                  ))}
                </select>
              </label>
              <button
                type="submit"
                className="rounded-xl bg-gold py-3 text-[15px] font-bold text-ink transition hover:brightness-95"
              >
                Request a call back
              </button>
            </form>
          )}
        </section>
      </Reveal>
    </div>
  );
}
