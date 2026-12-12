import type { MetadataRoute } from "next";
import { packages } from "@/data/packages";
import { rentals } from "@/data/rentals";

const BASE = "https://www.thecanofy.com";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = ["", "/packages", "/rentals", "/camping", "/gallery", "/book"];
  return [
    ...pages.map((p) => ({ url: `${BASE}${p}` })),
    ...packages.map((x) => ({ url: `${BASE}/packages/${x.slug}` })),
    ...rentals.map((x) => ({ url: `${BASE}/rentals/${x.slug}` })),
  ];
}
