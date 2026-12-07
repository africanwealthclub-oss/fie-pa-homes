import Link from "next/link";
import SearchHero from "@/components/SearchHero";
import AlertForm from "@/components/AlertForm";
import FeaturedTabs from "@/components/FeaturedTabs";
import Reveal from "@/components/Reveal";
import { AGENTS, AREAS, GUIDE_ARTICLES, LISTINGS, REGIONS, agentListings, pexels } from "@/lib/data";

/* Category cards — counts computed from the actual 12-home demo data. */
const CATEGORIES = [
  { name: "Houses", count: LISTINGS.filter((l) => l.type === "House").length, href: "/listings?type=House", photo: "323780" },
  { name: "Apartments", count: LISTINGS.filter((l) => l.type === "Apartment").length, href: "/listings?type=Apartment", photo: "323775" },
  { name: "Townhouses", count: LISTINGS.filter((l) => l.type === "Townhouse").length, href: "/listings?type=Townhouse", photo: "164558" },
  { name: "Land", count: LISTINGS.filter((l) => l.type === "Land").length, href: "/listings?type=Land", photo: "259280" },
  { name: "Short stay", count: LISTINGS.filter((l) => l.status === "shortstay").length, href: "/listings?status=shortstay", photo: "1396122" },
];

const GUIDE_PHOTOS: Record<string, string> = {
  "buying-in-ghana": "186077",
  "renting-in-accra": "259600",
  "land-title-checks": "210617",
};

/* Stats band — honest numbers from lib/data.ts only, no invented figures. */
const STATS = [
  { big: String(LISTINGS.length), small: "homes listed in this demo" },
  { big: String(AGENTS.length), small: "verified agents" },
  { big: String(AREAS.length), small: "areas covered" },
  { big: String(REGIONS[0].count), small: "homes in Greater Accra" },
];

export default function Home() {
  return (
    <div>
      <SearchHero />

      {/* 3. Quick browse / popular areas */}
      <section className="bg-cream py-12" aria-labelledby="areas-h">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <p className="text-xs font-bold uppercase tracking-[0.14em] text-gold-deep">Where to look</p>
          <h2 id="areas-h" className="mt-1 font-display text-[28px]">
            Popular areas in Accra
          </h2>
          <p className="mt-1 text-muted">Neighbourhoods our buyers and renters ask for most.</p>
          <div className="mt-5 flex flex-wrap gap-3">
            {AREAS.map((a) => (
              <Link
                key={a.name}
                href={`/listings?area=${encodeURIComponent(a.name)}`}
                className="rounded-full border border-border bg-white px-5 py-3 text-[15px] font-medium text-ink transition hover:border-brand hover:bg-brand hover:text-white"
              >
                {a.name} · {a.count}
              </Link>
            ))}
          </div>
          <p className="mt-4 flex flex-wrap gap-x-6 gap-y-1 text-sm text-muted">
            {REGIONS.map((r) => (
              <span key={r.name}>
                {r.name} · {r.count} listings
              </span>
            ))}
          </p>
        </div>
      </section>

      {/* 4. Featured listings grid */}
      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6" aria-labelledby="featured-h">
        <p className="text-xs font-bold uppercase tracking-[0.14em] text-gold-deep">Featured</p>
        <h2 id="featured-h" className="mt-1 font-display text-[28px]">
          Featured listings
        </h2>
        <p className="mt-1 text-muted">Hand-picked homes, verified by our agents.</p>
        <div className="mt-6">
          <FeaturedTabs />
        </div>
      </section>

      {/* 5. Explore by category — real photos, never colour blocks */}
      <section className="bg-cream py-12" aria-labelledby="cat-h">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <p className="text-xs font-bold uppercase tracking-[0.14em] text-gold-deep">
            Explore by category
          </p>
          <h2 id="cat-h" className="mt-1 font-display text-[28px]">
            Property types
          </h2>
          <p className="mt-1 text-muted">Houses, apartments, land and more — across Accra.</p>
          <div className="mt-6 grid grid-cols-2 gap-4 md:grid-cols-5">
            {CATEGORIES.map((c, i) => (
              <Reveal key={c.name} delay={i * 70}>
                <Link
                  href={c.href}
                  className="group block overflow-hidden rounded-2xl border border-border bg-white transition hover:shadow-lg"
                >
                  <img
                    src={pexels(Number(c.photo), 500)}
                    alt={c.name}
                    loading="lazy"
                    className="aspect-[16/10] w-full object-cover transition duration-500 group-hover:scale-[1.04]"
                  />
                  <div className="p-4">
                    <p className="text-[17px] font-bold">{c.name}</p>
                    <p className="mt-0.5 text-sm text-muted">{c.count} homes</p>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Why us / stats band — data only */}
      <section className="bg-brand-dark py-12" aria-label="Why Fie Pa Homes">
        <div className="mx-auto grid max-w-7xl grid-cols-2 gap-8 px-4 sm:px-6 lg:grid-cols-4">
          {STATS.map((s) => (
            <div key={s.small}>
              <p className="font-display text-4xl tabular-nums text-gold-soft">{s.big}</p>
              <p className="mt-1 text-sm text-white">{s.small}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 7. Featured agents */}
      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6" aria-labelledby="agents-h">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.14em] text-gold-deep">
              Meet the team
            </p>
            <h2 id="agents-h" className="mt-1 font-display text-[28px]">
              Featured agents
            </h2>
            <p className="mt-1 text-muted">Real people, real numbers — call them directly.</p>
          </div>
          <Link href="/agents" className="text-sm font-semibold text-brand hover:underline">
            All agents →
          </Link>
        </div>
        <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {AGENTS.map((a, i) => (
            <Reveal key={a.id} delay={i * 80}>
              <Link href="/agents" className="group block">
                <img
                  src={pexels(Number(a.photo), 600)}
                  alt={a.name}
                  loading="lazy"
                  className="aspect-square w-full rounded-2xl object-cover transition group-hover:opacity-95"
                />
                <p className="mt-3 text-[17px] font-bold">{a.name}</p>
                <p className="text-sm text-muted">{a.role}</p>
                <p className="mt-1 text-sm font-semibold text-gold-deep">{agentListings(a.id)} listings</p>
                <p className="text-sm text-ink">{a.phone}</p>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>

      {/* 8. Services: valuation, mortgage calculator, list property */}
      <section className="bg-cream py-12" aria-labelledby="services-h">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <p className="text-xs font-bold uppercase tracking-[0.14em] text-gold-deep">
            For owners &amp; buyers
          </p>
          <h2 id="services-h" className="mt-1 font-display text-[28px]">
            Services
          </h2>
          <p className="mt-1 text-muted">Valuation, finance and listing — in one place.</p>
          <div className="mt-6 grid gap-6 lg:grid-cols-3">
            <div className="h-full rounded-2xl border border-border bg-white p-7">
              <h3 className="font-display text-xl text-brand">What&apos;s your home worth?</h3>
              <p className="mt-2 text-[15px] leading-relaxed text-muted">
                A free valuation from a local agent who knows your street.
              </p>
              <Link href="/valuation" className="mt-4 inline-block font-bold text-gold-deep hover:underline">
                Get a valuation →
              </Link>
            </div>
            <div className="h-full rounded-2xl border border-border bg-white p-7">
              <h3 className="font-display text-xl text-brand">Mortgage calculator</h3>
              <p className="mt-2 text-[15px] leading-relaxed text-muted">
                Work out what a home in Accra costs you each month.
              </p>
              <Link href="/valuation#mortgage" className="mt-4 inline-block font-bold text-gold-deep hover:underline">
                Calculate →
              </Link>
            </div>
            <div className="h-full rounded-2xl border border-border bg-white p-7">
              <h3 className="font-display text-xl text-brand">List your property</h3>
              <p className="mt-2 text-[15px] leading-relaxed text-muted">
                Advertise with us — photos, viewings and paperwork handled.
              </p>
              <Link href="/valuation#list" className="mt-4 inline-block font-bold text-gold-deep hover:underline">
                List with us →
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 9. Guides + property alerts + app download */}
      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6" aria-labelledby="guides-h">
        <p className="text-xs font-bold uppercase tracking-[0.14em] text-gold-deep">
          Guides &amp; advice
        </p>
        <h2 id="guides-h" className="mt-1 font-display text-[28px]">
          Buying and renting in Ghana
        </h2>
        <p className="mt-1 text-muted">Straight answers before you pay a pesewa.</p>
        <div className="mt-6 grid gap-6 md:grid-cols-3">
          {GUIDE_ARTICLES.map((g, i) => (
            <Reveal key={g.slug} delay={i * 80}>
              <Link
                href="/advice"
                className="group block h-full overflow-hidden rounded-2xl border border-border bg-white transition hover:border-brand hover:shadow-lg"
              >
                <img
                  src={pexels(Number(GUIDE_PHOTOS[g.slug]), 800)}
                  alt={g.title}
                  loading="lazy"
                  className="aspect-[16/9] w-full object-cover transition duration-500 group-hover:scale-[1.04]"
                />
                <div className="p-6">
                  <p className="text-xs font-semibold uppercase tracking-wide text-muted">
                    Guide · {g.read}
                  </p>
                  <h3 className="mt-2 font-display text-lg leading-snug">{g.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">{g.excerpt}</p>
                  <span className="mt-3 inline-block text-sm font-bold text-gold-deep">
                    Read the guide →
                  </span>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Property alerts + app download */}
      <section className="bg-brand py-12" aria-labelledby="alerts-h">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-6 px-4 sm:px-6 lg:flex-row lg:items-center">
          <div>
            <h2 id="alerts-h" className="font-display text-2xl text-white">
              Get property alerts
            </h2>
            <p className="mt-1 text-[15px] text-white/75">
              New homes in your area, in your inbox — no spam, unsubscribe anytime.
            </p>
            <p className="mt-4 flex flex-wrap gap-3">
              <span className="rounded-xl border border-white/30 px-4 py-2.5 text-sm font-semibold text-white">
                Download on the App Store · coming soon
              </span>
              <span className="rounded-xl border border-white/30 px-4 py-2.5 text-sm font-semibold text-white">
                Get it on Google Play · coming soon
              </span>
            </p>
          </div>
          <AlertForm />
        </div>
      </section>
    </div>
  );
}
