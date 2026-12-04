import type { Metadata } from "next";
import { PAGES, SITE_NAME } from "@/data/site";
import type { PageKey } from "@/types";

export const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";

/** Title, description, canonical, Open Graph and Twitter metadata for a page. */
export function buildPageMetadata(page: PageKey): Metadata {
  const { path, title, description, og } = PAGES[page];
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      locale: "vi_VN",
      siteName: SITE_NAME,
      url: path,
      title,
      description,
      images: [{ url: `/assets/${og}`, width: 1200, height: 630 }],
    },
    twitter: { card: "summary_large_image" },
  };
}
