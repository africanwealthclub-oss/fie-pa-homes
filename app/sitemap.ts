import type { MetadataRoute } from "next";
import { LISTINGS } from "@/lib/data";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = "https://fie-pa-homes-dave-da3c.vercel.app";
  const pages = ["", "/listings", "/agents", "/advice", "/valuation", "/admin", "/customer"];
  return [
    ...pages.map((p) => ({ url: `${base}${p}`, lastModified: new Date() })),
    ...LISTINGS.map((l) => ({
      url: `${base}/listings/${l.id}`,
      lastModified: new Date(),
    })),
  ];
}
