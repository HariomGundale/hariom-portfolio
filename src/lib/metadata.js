import { siteConfig } from "./siteConfig";

/**
 * Builds a Next.js Metadata object for a page, keeping title/description/OG/
 * Twitter data in sync from a single call site instead of repeating it
 * per-page. Pass `path` as the route (e.g. "/projects") for canonical + OG URL.
 */
export function buildMetadata({
  title,
  description,
  path = "/",
  keywords = [],
  image = "/og-image.png",
}) {
  const fullTitle =
    path === "/" ? title : `${title} | ${siteConfig.name}`;
  const url = `${siteConfig.url}${path}`;

  return {
    title: fullTitle,
    description,
    keywords: keywords.length ? keywords : undefined,
    alternates: {
      canonical: url,
    },
    openGraph: {
      title: fullTitle,
      description,
      url,
      siteName: siteConfig.name,
      images: [{ url: image, width: 1200, height: 630, alt: fullTitle }],
      locale: "en_US",
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      images: [image],
    },
  };
}