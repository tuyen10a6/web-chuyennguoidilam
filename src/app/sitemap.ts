import type { MetadataRoute } from "next";
import { PAGES } from "@/data/site";
import { SITE_URL } from "@/lib/metadata";

export default function sitemap(): MetadataRoute.Sitemap {
  return Object.values(PAGES).map((page) => ({ url: new URL(page.path, SITE_URL).toString() }));
}
