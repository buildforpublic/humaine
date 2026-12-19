import type { Metadata } from "next";

/** The host the site is served on (the apex 308-redirects here). */
export const SITE_URL = "https://www.humaine-movement.com";
export const SITE_NAME = "HumAIne Movement";
export const ORG_ID = `${SITE_URL}/#organization`;

/** Default share image: a frame from the manifesto film, with the HumAIne banner. */
export const OG_IMAGE = {
  url: "/video-poster.jpg",
  width: 1280,
  height: 720,
  alt: "A HumAIne founding member speaking next to the HumAIne banner",
};

export const absoluteUrl = (path: string) => `${SITE_URL}${path === "/" ? "" : path}`;

/**
 * Per-page metadata with a canonical, Open Graph and Twitter tags.
 * Next.js replaces (not merges) a parent's `openGraph`, so every page sets
 * the full object here instead of relying on the layout.
 */
export function pageMetadata({
  path,
  title,
  description,
  shareTitle,
  shareDescription,
}: {
  path: string;
  /** Page title; the layout template adds " · HumAIne". */
  title: string;
  description: string;
  /** Title for social cards, if different from the page title. */
  shareTitle?: string;
  shareDescription?: string;
}): Metadata {
  const ogTitle = shareTitle ?? title;
  const ogDescription = shareDescription ?? description;
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      title: ogTitle,
      description: ogDescription,
      url: path,
      siteName: SITE_NAME,
      locale: "en_US",
      type: "website",
      images: [OG_IMAGE],
    },
    twitter: {
      card: "summary_large_image",
      title: ogTitle,
      description: ogDescription,
      images: [OG_IMAGE.url],
    },
  };
}

/** Serialise JSON-LD safely for a <script> tag. */
export const jsonLdString = (data: unknown) => JSON.stringify(data).replace(/</g, "\\u003c");
