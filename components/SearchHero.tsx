"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { AREAS, LISTINGS } from "@/lib/data";

const TABS = [
  { id: "sale", label: "Buy" },
  { id: "rent", label: "Rent" },
  { id: "shortstay", label: "Short Lease" },
  { id: "land", label: "Land" },
] as const;

export default function SearchHero() {
  const router = useRouter();
  const [tab, setTab] = useState<string>("sale");
  const [area, setArea] = useState("");
  const [type, setType] = useState("");
  const [minPrice, setMinPrice] = useState("");
  const [maxPrice, setMaxPrice] = useState("");
  const [beds, setBeds] = useState("");

  const search = (e: React.FormEvent) => {
    e.preventDefault();
    const q = new URLSearchParams();
    if (tab === "land") q.set("type", "Land");
    else q.set("status", tab);
    if (area) q.set("area", area);
    if (type) q.set("type", type);
    if (minPrice) q.set("min", minPrice);
    if (maxPrice) q.set("max", maxPrice);
    if (beds) q.set("beds", beds);
    router.push(`/listings?${q.toString()}`);
  };

  return (
    <section className="relative" aria-label="Search properties">
      {/* Full-bleed hero photo */}
      <div className="relative h-[560px] overflow-hidden">
        <img
          src="https://images.pexels.com/photos/106399/pexels-photo-106399.jpeg?auto=compress&cs=tinysrgb&w=1920"
          alt="A family home at dusk in Accra"
          className="h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-brand-dark/60 via-brand-dark/35 to-brand-dark/55" />
        <div className="absolute inset-x-0 top-0 mx-auto max-w-7xl px-4 pt-14 sm:px-6 sm:pt-20">
          <h1 className="hero-in max-w-3xl font-display text-[clamp(2.25rem,1.4rem+3.4vw,3.25rem)] leading-tight text-white">
            Find your dream home in Accra
          </h1>
          <p
            className="hero-in mt-4 max-w-xl text-lg leading-relaxed text-white/90"
            style={{ "--hero-delay": "120ms" } as React.CSSProperties}
          >
            Buy, rent or stay a while — verified homes across Accra, from East Legon to Tse Addo.
          </p>
        </div>
      </div>

      {/* Search panel, overlapping the hero */}
      <div className="mx-auto -mt-[104px] max-w-7xl px-4 sm:px-6">
        <form
          onSubmit={search}
          className="hero-in relative rounded-2xl bg-white p-4 shadow-[0_16px_48px_rgba(20,32,27,0.18)] sm:p-6"
          style={{ "--hero-delay": "240ms" } as React.CSSProperties}
        >
          <div className="flex flex-wrap gap-2" role="tablist" aria-label="Search by purpose">
            {TABS.map((t) => (
              <button
                key={t.id}
                type="button"
                role="tab"
                aria-selected={tab === t.id}
                onClick={() => setTab(t.id)}
                className={`rounded-full px-4 py-2.5 text-sm font-semibold transition ${
                  tab === t.id ? "bg-brand text-white" : "bg-field text-ink hover:bg-border"
                }`}
              >
                {t.label}
              </button>
            ))}
          </div>
          <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-[1fr_1fr_1fr_0.7fr_auto]">
            <label className="block rounded-xl bg-cream px-3.5 py-2.5">
              <span className="block text-[11px] font-semibold text-muted">Location / area</span>
              <select
                value={area}
                onChange={(e) => setArea(e.target.value)}
                className="mt-0.5 w-full bg-transparent text-[15px] outline-none"
                aria-label="Location or area"
              >
                <option value="">All Accra</option>
                {AREAS.map((a) => (
                  <option key={a.name} value={a.name}>
                    {a.name}
                  </option>
                ))}
              </select>
            </label>
            <label className="block rounded-xl bg-cream px-3.5 py-2.5">
              <span className="block text-[11px] font-semibold text-muted">Property type</span>
              <select
                value={type}
                onChange={(e) => setType(e.target.value)}
                className="mt-0.5 w-full bg-transparent text-[15px] outline-none"
                aria-label="Property type"
              >
                <option value="">Any type</option>
                {["House", "Apartment", "Townhouse", "Land", "Commercial"].map((t) => (
                  <option key={t} value={t}>
                    {t}
                  </option>
                ))}
              </select>
            </label>
            <label className="block rounded-xl bg-cream px-3.5 py-2.5">
              <span className="block text-[11px] font-semibold text-muted">Price range (GH₵)</span>
              <span className="mt-0.5 flex items-center gap-2 text-[15px]">
                <input
                  type="number"
                  min={0}
                  value={minPrice}
                  onChange={(e) => setMinPrice(e.target.value)}
                  placeholder="Min"
                  aria-label="Minimum price in cedis"
                  className="w-full bg-transparent outline-none placeholder:text-muted"
                />
                <span className="text-muted">–</span>
                <input
                  type="number"
                  min={0}
                  value={maxPrice}
                  onChange={(e) => setMaxPrice(e.target.value)}
                  placeholder="Max"
                  aria-label="Maximum price in cedis"
                  className="w-full bg-transparent outline-none placeholder:text-muted"
                />
              </span>
            </label>
            <label className="block rounded-xl bg-cream px-3.5 py-2.5">
              <span className="block text-[11px] font-semibold text-muted">Beds</span>
              <select
                value={beds}
                onChange={(e) => setBeds(e.target.value)}
                className="mt-0.5 w-full bg-transparent text-[15px] outline-none"
                aria-label="Minimum bedrooms"
              >
                <option value="">Any</option>
                {[1, 2, 3, 4, 5].map((b) => (
                  <option key={b} value={b}>
                    {b}+ beds
                  </option>
                ))}
              </select>
            </label>
            <button
              type="submit"
              className="rounded-xl bg-gold px-8 py-3.5 text-[16px] font-bold text-ink transition hover:brightness-95 active:scale-[0.97]"
            >
              Search →
            </button>
          </div>
          <p className="mt-3 text-sm text-muted">
            {LISTINGS.length} homes listed in this demo · all in Greater Accra
          </p>
        </form>
      </div>
    </section>
  );
}
