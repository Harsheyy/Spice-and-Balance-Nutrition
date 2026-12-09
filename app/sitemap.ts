import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return ["", "/services", "/pricing", "/book", "/contact", "/privacy"].map((p) => ({ url: SITE_URL + p }));
}
