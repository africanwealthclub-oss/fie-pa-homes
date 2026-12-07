"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Logo } from "./Logo";

const NAV = [
  { href: "/listings?status=sale", label: "Buy" },
  { href: "/listings?status=rent", label: "Rent" },
  { href: "/listings?status=shortstay", label: "Short Stay" },
  { href: "/listings?type=Land", label: "Land" },
  { href: "/agents", label: "Agents" },
  { href: "/advice", label: "Blog & Advice" },
];

export default function SiteHeader() {
  const pathname = usePathname();
  return (
    <header className="sticky top-0 z-40 border-b border-border bg-white/95 backdrop-blur">
      {/* Slim top bar */}
      <div className="bg-brand-dark text-white">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-1.5 text-xs sm:px-6">
          <span className="font-semibold tracking-wide text-gold-soft">
            SAMPLE DEMO — fictional agency, not a real business
          </span>
          <a href="tel:+233240000001" className="hidden hover:underline sm:block">
            +233 24 000 0001 · hello@fie-pa-homes.com
          </a>
        </div>
      </div>
      <div className="mx-auto flex max-w-7xl items-center gap-6 px-4 py-3 sm:px-6">
        <Logo />
        <nav className="mx-auto hidden items-center gap-7 text-[15px] lg:flex" aria-label="Main">
          {NAV.map((n) => (
            <Link
              key={n.label}
              href={n.href}
              className={`hover:text-brand ${
                pathname === n.href.split("?")[0] && pathname !== "/" ? "font-semibold text-brand" : ""
              }`}
            >
              {n.label}
            </Link>
          ))}
        </nav>
        <div className="ml-auto flex items-center gap-4 lg:ml-0">
          <Link
            href="/valuation#list"
            className="hidden rounded-full bg-gold px-5 py-2.5 text-[15px] font-semibold text-ink transition hover:brightness-95 sm:block"
          >
            List Property
          </Link>
          <Link href="/customer" className="text-[15px] font-semibold text-brand hover:underline">
            Log in
          </Link>
          <Link
            href="/customer"
            className="hidden text-[15px] font-semibold text-brand hover:underline sm:block"
          >
            Sign up
          </Link>
        </div>
      </div>
      {/* Mobile nav */}
      <nav
        className="flex gap-5 overflow-x-auto border-t border-border px-4 py-2.5 text-sm lg:hidden"
        aria-label="Main mobile"
      >
        {NAV.map((n) => (
          <Link key={n.label} href={n.href} className="whitespace-nowrap hover:text-brand">
            {n.label}
          </Link>
        ))}
      </nav>
    </header>
  );
}
