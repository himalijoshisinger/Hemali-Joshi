import type { Metadata } from "next";

export const SITE_URL = "https://www.himalijoshi.com";

type PageSeoOptions = {
  title: string;
  description: string;
  path: string;
  keywords?: string[];
};

/** Build consistent Next.js page metadata with canonical, Open Graph, and Twitter tags. */
export function buildPageMetadata({
  title,
  description,
  path,
  keywords,
}: PageSeoOptions): Metadata {
  return {
    title,
    description,
    ...(keywords ? { keywords } : {}),
    alternates: {
      canonical: path,
    },
    openGraph: {
      title,
      description,
      url: path,
      siteName: "Himali Joshi Official",
      locale: "en_IN",
      type: "website",
      images: [
        {
          url: "/icon.png",
          width: 800,
          height: 800,
          alt: "Himali Joshi Official Icon Logo",
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: ["/icon.png"],
    },
  };
}

/** Build a schema.org BreadcrumbList node for a page hierarchy. */
export function buildBreadcrumbSchema(
  items: Array<{ name: string; path: string }>
) {
  return {
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name: item.name,
      item: `${SITE_URL}${item.path === "/" ? "" : item.path}`,
    })),
  };
}
