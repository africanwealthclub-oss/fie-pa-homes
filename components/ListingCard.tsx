"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { agentById, pexels, priceLabel, statusLabel, type Listing } from "@/lib/data";
import { loadSaved, toggleSaved } from "@/lib/saved";

/** Custom inline SVG icons (no emoji, no icon library). */
export function BedIcon({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className={className} aria-hidden="true">
      <path d="M3 18v-6a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v6" strokeLinecap="round" />
      <path d="M3 18h18M5 10V6h14v4" strokeLinecap="round" />
      <circle cx="7.5" cy="8" r="1" fill="currentColor" stroke="none" />
    </svg>
  );
}
export function BathIcon({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className={className} aria-hidden="true">
      <path d="M4 12h16v2a4 4 0 0 1-4 4H8a4 4 0 0 1-4-4v-2Z" strokeLinecap="round" />
      <path d="M6 12V6a2 2 0 0 1 4 0M8 18l-1 2M16 18l1 2" strokeLinecap="round" />
    </svg>
  );
}
export function SizeIcon({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className={className} aria-hidden="true">
      <rect x="4" y="4" width="16" height="16" rx="2" />
      <path d="M9 4v16M4 9h16" strokeLinecap="round" opacity="0.45" />
    </svg>
  );
}
export function PinIcon({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className={className} aria-hidden="true">
      <path d="M12 21s-7-5.5-7-11a7 7 0 0 1 14 0c0 5.5-7 11-7 11Z" strokeLinecap="round" />
      <circle cx="12" cy="10" r="2.5" />
    </svg>
  );
}
export function HeartIcon({ filled = false, className = "h-5 w-5" }: { filled?: boolean; className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill={filled ? "currentColor" : "none"}
      stroke="currentColor"
      strokeWidth="1.8"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M12 20.5s-7.5-4.7-9.3-9.2C1.5 7.9 3.6 4.5 7 4.5c2 0 3.6 1.1 5 3 1.4-1.9 3-3 5-3 3.4 0 5.5 3.4 4.3 6.8-1.8 4.5-9.3 9.2-9.3 9.2Z"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export default function ListingCard({ listing }: { listing: Listing }) {
  const agent = agentById(listing.agentId);
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    setSaved(loadSaved().includes(listing.id));
  }, [listing.id]);

  const onSave = () => {
    setSaved(toggleSaved(listing.id).includes(listing.id));
  };

  return (
    <article className="group relative overflow-hidden rounded-2xl bg-white shadow-[0_1px_2px_rgba(20,32,27,0.06),0_8px_24px_rgba(20,32,27,0.06)] transition hover:shadow-[0_2px_4px_rgba(20,32,27,0.08),0_16px_40px_rgba(20,32,27,0.12)]">
      <Link href={`/listings/${listing.id}`} className="block">
        <div className="relative h-56 overflow-hidden">
          <img
            src={pexels(Number(listing.photo), 900)}
            alt={listing.title}
            loading="lazy"
            className="h-full w-full object-cover transition duration-500 group-hover:scale-[1.04]"
          />
          <span className="absolute left-3 top-3 rounded-full bg-brand px-3 py-1.5 text-[13px] font-semibold text-white">
            {statusLabel(listing)}
          </span>
          {listing.featured && (
            <span className="absolute left-28 top-3 rounded-full bg-gold px-3 py-1.5 text-[13px] font-semibold text-ink">
              Featured
            </span>
          )}
        </div>
        <div className="p-4">
          <p className="text-xl font-bold text-brand">{priceLabel(listing)}</p>
          <h3 className="mt-1 text-[16px] font-semibold leading-snug">{listing.title}</h3>
          <p className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-muted">
            {listing.beds > 0 && (
              <span className="flex items-center gap-1.5">
                <BedIcon /> {listing.beds} beds
              </span>
            )}
            {listing.baths > 0 && (
              <span className="flex items-center gap-1.5">
                <BathIcon /> {listing.baths} baths
              </span>
            )}
            <span className="flex items-center gap-1.5">
              <SizeIcon /> {listing.sizeSqm.toLocaleString()} m²
            </span>
          </p>
          <p className="mt-2 flex items-center gap-1.5 text-sm text-muted">
            <PinIcon className="h-3.5 w-3.5 shrink-0" />
            {listing.address}, Accra
          </p>
          <p className="mt-3 flex items-center gap-2 border-t border-border pt-3 text-[13px] text-muted">
            <img
              src={pexels(Number(agent.photo), 100)}
              alt=""
              className="h-8 w-8 rounded-full object-cover"
              loading="lazy"
            />
            {agent.name}
          </p>
        </div>
      </Link>
      <button
        type="button"
        onClick={onSave}
        aria-pressed={saved}
        aria-label={saved ? `Remove ${listing.title} from saved homes` : `Save ${listing.title}`}
        className={`absolute right-3 top-3 flex h-10 w-10 items-center justify-center rounded-full shadow transition active:scale-95 ${
          saved ? "bg-gold text-ink" : "bg-white/90 text-ink hover:bg-white"
        }`}
      >
        <HeartIcon filled={saved} />
      </button>
    </article>
  );
}
