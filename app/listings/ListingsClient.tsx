"use client";

import { useMemo, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import ListingCard from "@/components/ListingCard";
import Reveal from "@/components/Reveal";
import { AREAS, LISTINGS, type Listing } from "@/lib/data";
import { bboxCovering, osmEmbedUrl, projectToPercent } from "@/lib/map";

type Sort = "newest" | "price-asc" | "price-desc";

export default function ListingsClient() {
  const params = useSearchParams();
  const router = useRouter();

  const [status, setStatus] = useState(params.get("status") ?? "");
  const [area, setArea] = useState(params.get("area") ?? "");
  const [type, setType] = useState(params.get("type") ?? "");
  const [beds, setBeds] = useState(params.get("beds") ?? "");
  const [baths, setBaths] = useState(params.get("baths") ?? "");
  const [furnished, setFurnished] = useState(params.get("furnished") === "1");
  const [min, setMin] = useState(params.get("min") ?? "");
  const [max, setMax] = useState(params.get("max") ?? "");
  const [sort, setSort] = useState<Sort>((params.get("sort") as Sort) ?? "newest");
  const [mapView, setMapView] = useState(false);

  const results = useMemo(() => {
    let out: Listing[] = [...LISTINGS];
    if (status) out = out.filter((l) => l.status === status);
    if (area) out = out.filter((l) => l.area === area);
    if (type) out = out.filter((l) => l.type === type);
    if (beds) out = out.filter((l) => l.beds >= Number(beds));
    if (baths) out = out.filter((l) => l.baths >= Number(baths));
    if (furnished) out = out.filter((l) => l.furnished);
    if (min) out = out.filter((l) => l.price >= Number(min));
    if (max) out = out.filter((l) => l.price <= Number(max));
    if (sort === "price-asc") out.sort((a, b) => a.price - b.price);
    if (sort === "price-desc") out.sort((a, b) => b.price - a.price);
    if (sort === "newest") out.sort((a, b) => a.listedDaysAgo - b.listedDaysAgo);
    return out;
  }, [status, area, type, beds, baths, furnished, min, max, sort]);

  const clear = () => {
    setStatus("");
    setArea("");
    setType("");
    setBeds("");
    setBaths("");
    setFurnished(false);
    setMin("");
    setMax("");
    router.replace("/listings");
  };

  // Real OpenStreetMap embed (F3) — bbox covering the filtered results, with
  // each listing pinned at its true coordinates.
  const mapBbox = useMemo(
    () =>
      results.length > 0
        ? bboxCovering(results.map((l) => ({ lat: l.lat, lng: l.lng })))
        : null,
    [results]
  );

  return (
    <div>
      <div className="mt-8 grid gap-8 lg:grid-cols-[280px_1fr]">
        {/* Filters */}
        <aside className="h-fit rounded-2xl border border-border bg-white p-5 lg:sticky lg:top-36">
          <div className="flex items-center justify-between">
            <h2 className="font-display text-lg">Filters</h2>
            <button onClick={clear} className="text-sm font-semibold text-brand hover:underline">
              Clear all
            </button>
          </div>
          <div className="mt-4 space-y-4 text-[15px]">
            <div>
              <label htmlFor="f-status" className="text-sm font-semibold">
                Purpose
              </label>
              <select
                id="f-status"
                value={status}
                onChange={(e) => setStatus(e.target.value)}
                className="mt-1 w-full rounded-xl border border-border px-3 py-2.5 outline-none focus:border-brand"
              >
                <option value="">Buy, rent or short stay</option>
                <option value="sale">For sale</option>
                <option value="rent">For rent</option>
                <option value="shortstay">Short stay</option>
              </select>
            </div>
            <div>
              <label htmlFor="f-area" className="text-sm font-semibold">
                Location
              </label>
              <select
                id="f-area"
                value={area}
                onChange={(e) => setArea(e.target.value)}
                className="mt-1 w-full rounded-xl border border-border px-3 py-2.5 outline-none focus:border-brand"
              >
                <option value="">All areas</option>
                {AREAS.map((a) => (
                  <option key={a.name} value={a.name}>
                    {a.name} ({a.count})
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label htmlFor="f-type" className="text-sm font-semibold">
                Property type
              </label>
              <select
                id="f-type"
                value={type}
                onChange={(e) => setType(e.target.value)}
                className="mt-1 w-full rounded-xl border border-border px-3 py-2.5 outline-none focus:border-brand"
              >
                <option value="">Any type</option>
                {["House", "Apartment", "Townhouse", "Land", "Commercial"].map((t) => (
                  <option key={t} value={t}>
                    {t}
                  </option>
                ))}
              </select>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label htmlFor="f-beds" className="text-sm font-semibold">
                  Bedrooms
                </label>
                <select
                  id="f-beds"
                  value={beds}
                  onChange={(e) => setBeds(e.target.value)}
                  className="mt-1 w-full rounded-xl border border-border px-3 py-2.5 outline-none focus:border-brand"
                >
                  <option value="">Any</option>
                  {[1, 2, 3, 4, 5].map((b) => (
                    <option key={b} value={b}>
                      {b}+ beds
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label htmlFor="f-baths" className="text-sm font-semibold">
                  Bathrooms
                </label>
                <select
                  id="f-baths"
                  value={baths}
                  onChange={(e) => setBaths(e.target.value)}
                  className="mt-1 w-full rounded-xl border border-border px-3 py-2.5 outline-none focus:border-brand"
                >
                  <option value="">Any</option>
                  {[1, 2, 3, 4, 5].map((b) => (
                    <option key={b} value={b}>
                      {b}+ baths
                    </option>
                  ))}
                </select>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label htmlFor="f-min" className="text-sm font-semibold">
                  Min GH₵
                </label>
                <input
                  id="f-min"
                  type="number"
                  min={0}
                  value={min}
                  onChange={(e) => setMin(e.target.value)}
                  placeholder="0"
                  className="mt-1 w-full rounded-xl border border-border px-3 py-2.5 outline-none focus:border-brand"
                />
              </div>
              <div>
                <label htmlFor="f-max" className="text-sm font-semibold">
                  Max GH₵
                </label>
                <input
                  id="f-max"
                  type="number"
                  min={0}
                  value={max}
                  onChange={(e) => setMax(e.target.value)}
                  placeholder="No max"
                  className="mt-1 w-full rounded-xl border border-border px-3 py-2.5 outline-none focus:border-brand"
                />
              </div>
            </div>
            <label className="flex items-center gap-2.5 text-sm font-semibold">
              <input
                type="checkbox"
                checked={furnished}
                onChange={(e) => setFurnished(e.target.checked)}
                className="h-4 w-4 accent-[#0c3b2e]"
              />
              Furnished only
            </label>
          </div>
        </aside>

        {/* Results */}
        <div>
          <div className="flex flex-wrap items-center justify-between gap-3">
            <p className="text-sm text-muted" role="status">
              {results.length} {results.length === 1 ? "property" : "properties"} found
            </p>
            <div className="flex items-center gap-3">
              <label className="flex items-center gap-2 text-sm">
                <span className="font-semibold">Sort</span>
                <select
                  value={sort}
                  onChange={(e) => setSort(e.target.value as Sort)}
                  className="rounded-xl border border-border px-3 py-2 outline-none focus:border-brand"
                  aria-label="Sort listings"
                >
                  <option value="newest">Newest first</option>
                  <option value="price-asc">Price: low to high</option>
                  <option value="price-desc">Price: high to low</option>
                </select>
              </label>
              <button
                onClick={() => setMapView((v) => !v)}
                aria-pressed={mapView}
                className={`rounded-full px-4 py-2 text-sm font-semibold ${
                  mapView ? "bg-brand text-white" : "border border-border bg-white"
                }`}
              >
                {mapView ? "Hide map" : "Map view"}
              </button>
            </div>
          </div>

          {mapView && mapBbox && (
            <div className="relative mt-4 h-72 overflow-hidden rounded-2xl border border-border bg-cream">
              <iframe
                title="Map of matching properties in Accra"
                src={osmEmbedUrl(mapBbox, { lat: results[0].lat, lng: results[0].lng })}
                className="absolute inset-0 h-full w-full border-0"
                loading="lazy"
              />
              {Array.from(
                new Map(
                  results.slice(0, 8).map((l) => [l.area, l])
                ).values()
              ).map((l) => {
                const pos = projectToPercent(l.lat, l.lng, mapBbox);
                // Keep pills inside the map bounds (they are centred on the
                // point, so clamp the anchor away from the edges).
                const left = Math.min(92, Math.max(8, pos.left));
                const top = Math.min(92, Math.max(8, pos.top));
                return (
                  <a
                    key={l.id}
                    href={`/listings/${l.id}`}
                    className="absolute z-10 -translate-x-1/2 -translate-y-1/2 rounded-full bg-brand px-3 py-1.5 text-xs font-bold text-white shadow-lg hover:bg-brand-dark"
                    style={{ left: `${left}%`, top: `${top}%` }}
                  >
                    {l.area}
                  </a>
                );
              })}
            </div>
          )}

          {results.length === 0 ? (
            <div className="mt-6 rounded-2xl border border-border bg-cream p-8 text-center">
              <p className="font-display text-xl">No properties match those filters</p>
              <p className="mt-2 text-muted">
                Try widening the price range or clearing the area filter.
              </p>
              <button
                onClick={clear}
                className="mt-4 rounded-full bg-brand px-6 py-2.5 text-sm font-semibold text-white"
              >
                Clear filters
              </button>
            </div>
          ) : (
            <div className="mt-6 grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
              {results.map((l, i) => (
                <Reveal key={l.id} delay={Math.min(i, 5) * 60}>
                  <ListingCard listing={l} />
                </Reveal>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
