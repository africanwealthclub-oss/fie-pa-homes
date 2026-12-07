import { Suspense } from "react";
import ListingsClient from "./ListingsClient";

export const metadata = {
  title: "Browse homes — Fie Pa Homes (SAMPLE DEMO)",
  description:
    "Houses, apartments, land and short stay in Accra. Filter by area, price, type, beds and baths.",
};

export default function ListingsPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6">
      <h1 className="font-display text-3xl sm:text-4xl">Find your home in Accra</h1>
      <p className="mt-2 text-muted">
        Filter by area, price, type, beds and baths — every listing is verified by a Fie Pa
        agent before it appears here.
      </p>
      <Suspense fallback={<p className="mt-8 text-muted">Loading listings…</p>}>
        <ListingsClient />
      </Suspense>
    </div>
  );
}
