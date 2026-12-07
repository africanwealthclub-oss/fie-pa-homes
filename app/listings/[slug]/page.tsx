import PropertyClient from "./PropertyClient";
import { LISTINGS, listingById, priceLabel } from "@/lib/data";

export async function generateStaticParams() {
  return LISTINGS.map((l) => ({ slug: l.id }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const l = listingById(slug);
  if (!l) return { title: "Property not found — Fie Pa Homes" };
  return {
    title: `${l.title} — ${priceLabel(l)} | Fie Pa Homes (SAMPLE DEMO)`,
    description: l.description,
  };
}

export default async function PropertyPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  return <PropertyClient id={slug} />;
}
