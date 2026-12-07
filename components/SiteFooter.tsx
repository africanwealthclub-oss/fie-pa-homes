import Link from "next/link";
import { Logo } from "./Logo";

const COLS: { title: string; links: { label: string; href: string }[] }[] = [
  {
    title: "Property types",
    links: [
      { label: "Houses for sale", href: "/listings?status=sale&type=House" },
      { label: "Apartments for rent", href: "/listings?status=rent&type=Apartment" },
      { label: "Land for sale", href: "/listings?type=Land" },
      { label: "Short stay", href: "/listings?status=shortstay" },
      { label: "All listings", href: "/listings" },
    ],
  },
  {
    title: "Popular areas",
    links: [
      { label: "East Legon", href: "/listings?area=East+Legon" },
      { label: "Airport Residential", href: "/listings?area=Airport+Residential" },
      { label: "Osu", href: "/listings?area=Osu" },
      { label: "Spintex", href: "/listings?area=Spintex" },
      { label: "Adjiringanor", href: "/listings?area=Adjiringanor" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "Our agents", href: "/agents" },
      { label: "Advice & guides", href: "/advice" },
      { label: "Valuation & mortgage", href: "/valuation" },
      { label: "List your property", href: "/valuation#list" },
      { label: "My viewings", href: "/customer" },
    ],
  },
  {
    title: "Legal",
    links: [
      { label: "Terms", href: "/advice" },
      { label: "Privacy", href: "/advice" },
      { label: "Cookies", href: "/advice" },
      { label: "Complaints", href: "/advice" },
    ],
  },
];

export default function SiteFooter() {
  return (
    <footer className="bg-brand-dark text-white">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-12 sm:grid-cols-2 sm:px-6 lg:grid-cols-5">
        <div>
          <Logo dark />
          <p className="mt-4 max-w-xs text-sm leading-relaxed text-white/70">
            Fie Pa — Twi for “good home”. A fictional Accra agency built to show what a modern
            property portal can do: verified listings, real agents and honest prices in GH₵.
          </p>
          <p className="mt-4 text-sm text-white/70">
            No. 7 Pineapple Street, East Legon, Accra
            <br />
            +233 24 000 0001
          </p>
          <p className="mt-4 flex gap-2" aria-label="Social links (demo)">
            <span className="flex h-9 w-9 items-center justify-center rounded-full border border-white/25 text-sm font-bold">f</span>
            <span className="flex h-9 w-9 items-center justify-center rounded-full border border-white/25 text-sm font-bold">X</span>
            <span className="flex h-9 w-9 items-center justify-center rounded-full border border-white/25 text-sm font-bold">in</span>
            <span className="flex h-9 w-9 items-center justify-center rounded-full border border-white/25 text-sm font-bold">IG</span>
          </p>
        </div>
        {COLS.map((c) => (
          <nav key={c.title} aria-label={c.title}>
            <h3 className="text-[15px] font-bold text-gold-soft">{c.title}</h3>
            <ul className="mt-3 space-y-2.5 text-sm text-white/70">
              {c.links.map((l) => (
                <li key={l.label}>
                  <Link href={l.href} className="hover:text-white hover:underline">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        ))}
      </div>
      <div className="border-t border-white/10">
        <p className="mx-auto max-w-7xl px-4 py-5 text-[13px] text-white/60 sm:px-6">
          © 2026 Fie Pa Homes — SAMPLE DEMO. Fictional agency; listings, agents and prices are
          illustrative. Photos: Pexels.
        </p>
      </div>
    </footer>
  );
}
