import Link from "next/link";
import Reveal from "@/components/Reveal";
import { GUIDE_ARTICLES, pexels } from "@/lib/data";

export const metadata = {
  title: "Advice & guides — Fie Pa Homes (SAMPLE DEMO)",
  description: "Plain-English guides to buying, renting and land in Accra.",
};

const GUIDE_PHOTOS: Record<string, string> = {
  "buying-in-ghana": "186077",
  "renting-in-accra": "259600",
  "land-title-checks": "210617",
};

export default function AdvicePage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-10 sm:px-6">
      <Reveal>
        <h1 className="font-display text-3xl sm:text-4xl">Advice &amp; guides</h1>
        <p className="mt-2 text-muted">
          Plain-English notes from the Fie Pa team — written for buyers, tenants and owners in
          Accra. General information, not legal advice.
        </p>
      </Reveal>
      <div className="mt-8 space-y-8">
        {GUIDE_ARTICLES.map((g, i) => (
          <Reveal key={g.slug} delay={i * 60}>
            <article
              id={g.slug}
              className="scroll-mt-32 overflow-hidden rounded-2xl border border-border bg-white"
            >
              <img
                src={pexels(Number(GUIDE_PHOTOS[g.slug]), 1200)}
                alt={g.title}
                loading="lazy"
                className="aspect-[16/7] w-full object-cover"
              />
              <div className="p-6 sm:p-8">
                <p className="text-xs font-semibold uppercase tracking-wide text-muted">
                  Guide · {g.read}
                </p>
                <h2 className="mt-2 font-display text-2xl">{g.title}</h2>
                <p className="mt-2 text-muted">{g.excerpt}</p>
                <ol className="mt-5 list-decimal space-y-3 pl-5 leading-relaxed">
                  {g.body.map((step, j) => (
                    <li key={j}>{step}</li>
                  ))}
                </ol>
              </div>
            </article>
          </Reveal>
        ))}
      </div>
      <Reveal className="mt-10 text-center">
        <Link
          href="/listings"
          className="inline-block rounded-full bg-brand px-7 py-3 text-[15px] font-semibold text-white hover:bg-brand-dark"
        >
          Browse listings →
        </Link>
      </Reveal>
    </div>
  );
}
