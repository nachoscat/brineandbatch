import type { Metadata } from "next";

const OG_IMAGE = { url: "/og.png", width: 1200, height: 630, alt: "Brine & Batch" };

/** Title, description, canonical URL and social preview tags for one page. */
export function pageMetadata(title: string, description: string, path: string): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      title,
      description,
      url: path,
      siteName: "Brine & Batch",
      type: "website",
      images: [OG_IMAGE],
    },
    twitter: { card: "summary_large_image", title, description, images: [OG_IMAGE.url] },
  };
}
