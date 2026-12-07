import Link from "next/link";
import Reveal from "@\/components/Reveal";
import { AGENTS, agentListings, pexels } from "@/lib/data";

export const metadata = {
  title: "Our agents — Fie Pa Homes (SAMPLE DEMO)",
  description: "Meet the Fie Pa Homes agents: sales, lettings, short stay and land specialists across Accra.",
};

export default function AgentsPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6">
      <Reveal>
        <h1 className="font-display text-3xl font-bold sm:text-4xl">Meet your agents</h1>
        <p className="mt-2 max-w-2xl text-muted">
          Every Fie Pa agent works one area deeply — so the person who shows you the house
          actually knows the street.
        </p>
      </Reveal>
      <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {AGENTS.map((a, i) => (
          <Reveal key={a.id} delay={i * 80}>
            <article className="overflow-hidden rounded-2xl border border-border bg-white">
              <img
                src={pexels(Number(a.photo), 600)}
                alt={a.name}
                className="aspect-square w-full object-cover"
              />
              <div className="p-5">
                <h2 className="text-lg font-bold">{a.name}</h2>
                <p className="text-sm text-muted">{a.role}</p>
                <p className="mt-2 text-sm">
                  <span className="font-semibold text-brand">{agentListings(a.id)} listings</span>
                  <span className="text-muted"> · {a.areas.join(", ")}</span>
                </p>
                <a
                  href={`tel:${a.phone.replace(/\s/g, "")}`}
                  className="mt-3 block text-[15px] font-semibold text-brand hover:underline"
                >
                  {a.phone}
                </a>
                <a
                  href={`mailto:${a.email}`}
                  className="text-sm text-muted hover:text-brand hover:underline"
                >
                  {a.email}
                </a>
                <Link
                  href="/listings"
                  className="mt-4 block rounded-full bg-brand py-2.5 text-center text-sm font-semibold text-white hover:bg-brand-dark"
                >
                  See {a.name.split(" ")[0]}&apos;s listings
                </Link>
              </div>
            </article>
          </Reveal>
        ))}
      </div>
    </div>
  );
}
