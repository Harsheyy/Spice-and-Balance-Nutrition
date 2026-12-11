import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();
  const pages: [string, number][] = [
    ["", 1], ["/services", 0.9], ["/book", 0.9], ["/pricing", 0.8], ["/contact", 0.7], ["/privacy", 0.2],
  ];
  return pages.map(([p, priority]) => ({ url: SITE_URL + p, lastModified, priority }));
}
