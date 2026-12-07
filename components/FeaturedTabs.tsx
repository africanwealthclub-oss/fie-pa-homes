"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import ListingCard from "@/components/ListingCard";
import Reveal from "@/components/Reveal";
import { LISTINGS } from "@/lib/data";

type Tab = "sale" | "rent" | "recent";

const TABS: { id: Tab; label: string; href: string }[] = [
  { id: "sale", label: "For Sale", href: "/listings?status=sale" },
  { id: "rent", label: "For Rent", href: "/listings?status=rent" },
  { id: "recent", label: "Recent Listings", href: "/listings?sort=newest" },
];

/** Featured listings grid with tabs (For Rent / For Sale / Recent Listings). */
export default function FeaturedTabs() {
  const [tab, setTab] = useState<Tab>("sale");

  const listings = useMemo(() => {
    if (tab === "sale") return LISTINGS.filter((l) => l.status === "sale").slice(0, 6);
    if (tab === "rent") return LISTINGS.filter((l) => l.status === "rent").slice(0, 6);
    return [...LISTINGS].sort((a, b) => a.listedDaysAgo - b.listedDaysAgo).slice(0, 6);
  }, [tab]);

  const activeHref = TABS.find((t) => t.id === tab)?.href ?? "/listings";

  return (
    <div>
      <div className="flex flex-wrap gap-2" role="tablist" aria-label="Featured listings">
        {TABS.map((t) => (
          <button
            key={t.id}
            type="button"
            role="tab"
            aria-selected={tab === t.id}
            onClick={() => setTab(t.id)}
            className={`rounded-full px-5 py-2.5 text-sm font-semibold transition ${
              tab === t.id ? "bg-brand text-white" : "bg-field text-ink hover:bg-border"
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>
      <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {listings.map((l, i) => (
          <Reveal key={l.id} delay={Math.min(i, 5) * 70}>
            <ListingCard listing={l} />
          </Reveal>
        ))}
      </div>
      <div className="mt-8 text-center">
        <Link
          href={activeHref}
          className="inline-block rounded-full border-2 border-brand px-7 py-3 text-[15px] font-semibold text-brand transition hover:bg-brand hover:text-white active:scale-[0.97]"
        >
          Browse all listings →
        </Link>
      </div>
    </div>
  );
}
