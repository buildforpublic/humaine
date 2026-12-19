import type { MetadataRoute } from "next";
import { absoluteUrl } from "@/lib/seo";

/**
 * Every public, indexable route. Left out on purpose: /admin and its
 * sub-pages (private, noindex).
 */
const paths = ["/", "/manifesto", "/resources", "/people/rashad", "/build-for-public"];

export default function sitemap(): MetadataRoute.Sitemap {
  return paths.map((path) => ({ url: absoluteUrl(path) }));
}
