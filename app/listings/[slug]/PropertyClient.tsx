"use client";

import { useState } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import BookingModal from "@/components/BookingModal";
import MortgageCalculator from "@/components/MortgageCalculator";
import ListingCard, { BathIcon, BedIcon, PinIcon, SizeIcon } from "@/components/ListingCard";
import Reveal from "@/components/Reveal";
import {
  LISTINGS,
  agentById,
  listingById,
  pexels,
  priceLabel,
  statusLabel,
} from "@/lib/data";
import { bboxAround, osmEmbedUrl } from "@/lib/map";

export default function PropertyPage({ id }: { id: string }) {
  const listing = listingById(id);
  const [bookingOpen, setBookingOpen] = useState(false);
  const [photo, setPhoto] = useState(0);
  const [callbackSent, setCallbackSent] = useState(false);

  if (!listing) notFound();
  const agent = agentById(listing.agentId);
  const similar = LISTINGS.filter(
    (l) => l.id !== listing.id && (l.area === listing.area || l.type === listing.type)
  ).slice(0, 3);
  const waNumber = agent.phone.replace(/\D/g, "");

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6">
      <Link href="/listings" className="text-sm font-semibold text-brand hover:underline">
        ← Back to search results
      </Link>

      {/* Gallery */}
      <div className="mt-5 grid gap-4 lg:grid-cols-[1fr_400px]">
        <div className="overflow-hidden rounded-2xl">
          <img
            src={pexels(Number(listing.gallery[photo]), 1400)}
            alt={listing.title}
            className="h-[320px] w-full object-cover sm:h-[480px]"
          />
        </div>
        <div className="grid grid-cols-3 gap-4 lg:grid-cols-1 lg:grid-rows-3">
          {listing.gallery.slice(0, 3).map((g, i) => (
            <button
              key={g}
              onClick={() => setPhoto(i)}
              aria-label={`View photo ${i + 1}`}
              aria-pressed={photo === i}
              className={`overflow-hidden rounded-2xl ring-2 transition ${
                photo === i ? "ring-brand" : "ring-transparent hover:ring-brand/50"
              }`}
            >
              <img
                src={pexels(Number(g), 600)}
                alt=""
                className="h-24 w-full object-cover lg:h-full"
                loading="lazy"
              />
            </button>
          ))}
        </div>
      </div>

      <div className="mt-8 grid gap-10 lg:grid-cols-[1fr_400px]">
        {/* Left column */}
        <div>
          <Reveal>
            <div className="flex flex-wrap items-center gap-3">
              <p className="font-display text-3xl text-brand sm:text-4xl">
                {priceLabel(listing)}
              </p>
              <span className="rounded-full bg-brand px-3 py-1.5 text-[13px] font-semibold text-white">
                {statusLabel(listing)}
              </span>
              {listing.featured && (
                <span className="rounded-full bg-gold px-3 py-1.5 text-[13px] font-semibold text-ink">
                  Featured
                </span>
              )}
            </div>
            <h1 className="mt-3 font-display text-2xl leading-snug sm:text-[28px]">
              {listing.title}
            </h1>
            <p className="mt-1 flex items-center gap-1.5 text-muted">
              <PinIcon /> {listing.address}, Accra · Listed {listing.listedDaysAgo} days ago
            </p>
            <div className="mt-5 flex flex-wrap gap-2.5">
              {listing.beds > 0 && (
                <span className="flex items-center gap-2 rounded-full bg-cream px-4 py-2.5 text-sm font-semibold text-brand">
                  <BedIcon /> {listing.beds} Bedrooms
                </span>
              )}
              {listing.baths > 0 && (
                <span className="flex items-center gap-2 rounded-full bg-cream px-4 py-2.5 text-sm font-semibold text-brand">
                  <BathIcon /> {listing.baths} Bathrooms
                </span>
              )}
              <span className="flex items-center gap-2 rounded-full bg-cream px-4 py-2.5 text-sm font-semibold text-brand">
                <SizeIcon /> {listing.sizeSqm.toLocaleString()} m²
              </span>
              {listing.parking > 0 && (
                <span className="rounded-full bg-cream px-4 py-2.5 text-sm font-semibold text-brand">
                  {listing.parking} Parking
                </span>
              )}
              {listing.furnished && (
                <span className="rounded-full bg-cream px-4 py-2.5 text-sm font-semibold text-brand">
                  Furnished
                </span>
              )}
            </div>
          </Reveal>

          <Reveal className="mt-8">
            <h2 className="font-display text-xl">About this home</h2>
            <p className="mt-3 max-w-3xl leading-relaxed">{listing.description}</p>
          </Reveal>

          <Reveal className="mt-8">
            <h2 className="font-display text-xl">Amenities</h2>
            <ul className="mt-3 grid max-w-3xl grid-cols-2 gap-x-8 gap-y-2.5 text-[15px]">
              {listing.amenities.map((a) => (
                <li key={a} className="flex items-start gap-2">
                  <span className="font-bold text-brand" aria-hidden="true">
                    ✓
                  </span>
                  {a}
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal className="mt-8">
            <h2 className="font-display text-xl">Location</h2>
            <div className="relative mt-3 h-72 overflow-hidden rounded-2xl border border-border">
              <iframe
                title={`Map showing the location of this home in ${listing.area}, Accra`}
                src={osmEmbedUrl(bboxAround(listing.lat, listing.lng), {
                  lat: listing.lat,
                  lng: listing.lng,
                })}
                className="absolute inset-0 h-full w-full border-0"
                loading="lazy"
              />
              <p className="absolute left-3 top-3 z-10 flex items-center gap-1.5 rounded-full bg-white px-4 py-2 text-sm font-semibold shadow">
                <PinIcon /> {listing.area}, Accra · {Math.abs(listing.lat).toFixed(4)}° N,{" "}
                {Math.abs(listing.lng).toFixed(4)}° W
              </p>
              <p className="absolute bottom-2 right-2 z-10 rounded-full bg-white/90 px-2.5 py-1 text-[11px] shadow">
                © <a href="https://www.openstreetmap.org/copyright" className="underline">OpenStreetMap</a> contributors
              </p>
            </div>
            <p className="mt-2 text-sm text-muted">
              Approximate location — the agent will share the exact location before your
              viewing.
            </p>
          </Reveal>

          {listing.status !== "shortstay" && (
            <Reveal className="mt-8">
              <MortgageCalculator price={listing.status === "sale" ? listing.price : 1950000} />
            </Reveal>
          )}
        </div>

        {/* Right column: agent card */}
        <div>
          <Reveal>
            <div className="rounded-2xl border border-border bg-white p-6 shadow-[0_8px_24px_rgba(20,32,27,0.06)] lg:sticky lg:top-36">
              <div className="flex items-center gap-4">
                <img
                  src={pexels(Number(agent.photo), 200)}
                  alt={agent.name}
                  className="h-[72px] w-[72px] rounded-full object-cover"
                />
                <div>
                  <p className="text-lg font-bold">{agent.name}</p>
                  <p className="text-sm text-muted">{agent.role} · Fie Pa Homes agent</p>
                  <a href={`tel:${waNumber}`} className="text-[15px] font-semibold text-brand hover:underline">
                    {agent.phone}
                  </a>
                </div>
              </div>
              <button
                onClick={() => setBookingOpen(true)}
                className="mt-5 w-full rounded-full bg-gold py-3.5 text-[15px] font-bold text-ink transition hover:brightness-95 active:scale-[0.97]"
              >
                Book a viewing
              </button>
              <button
                onClick={() => setCallbackSent(true)}
                disabled={callbackSent}
                className="mt-3 w-full rounded-full border-2 border-brand py-3 text-[15px] font-semibold text-brand transition hover:bg-brand hover:text-white disabled:border-border disabled:text-muted"
              >
                {callbackSent ? "Callback requested ✓" : "Request a call back"}
              </button>
              <p className="mt-3 text-center text-sm text-muted">
                or WhatsApp{" "}
                <a href={`https://wa.me/${waNumber}`} className="font-semibold text-brand hover:underline">
                  {agent.phone}
                </a>
              </p>
              <p className="mt-4 rounded-xl bg-cream px-4 py-3 text-xs leading-relaxed text-muted">
                Viewings are free and carry no obligation. The agent confirms by phone or
                WhatsApp, usually within the hour.
              </p>
            </div>
          </Reveal>
        </div>
      </div>

      {/* Similar properties */}
      {similar.length > 0 && (
        <section className="mt-14" aria-labelledby="similar-h">
          <h2 id="similar-h" className="font-display text-2xl">
            Similar properties
          </h2>
          <div className="mt-5 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {similar.map((l) => (
              <ListingCard key={l.id} listing={l} />
            ))}
          </div>
        </section>
      )}

      {/* Mobile sticky CTA — thumb-reachable primary action (senior-uiux-designer §5) */}
      <div className="fixed inset-x-0 bottom-0 z-40 flex items-center justify-between gap-3 border-t border-border bg-white/95 px-4 py-3 backdrop-blur lg:hidden">
        <div className="min-w-0">
          <p className="truncate text-sm font-bold text-brand">{priceLabel(listing)}</p>
          <p className="truncate text-xs text-muted">
            {listing.beds > 0 ? `${listing.beds}-bed · ` : ""}
            {listing.area}
          </p>
        </div>
        <button
          onClick={() => setBookingOpen(true)}
          className="shrink-0 rounded-full bg-gold px-6 py-3 text-[15px] font-bold text-ink active:scale-[0.97]"
        >
          Book a viewing
        </button>
      </div>

      <BookingModal listing={listing} open={bookingOpen} onClose={() => setBookingOpen(false)} />
    </div>
  );
}
