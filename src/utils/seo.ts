import type { Metadata } from "next";

export const SITE_URL = "https://www.himalijoshi.com";

type PageSeoOptions = {
  title: string;
  description: string;
  path: string;
  keywords?: string[];
};

/** Build consistent Next.js page metadata with per-route canonical and Open Graph URLs. */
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
    },
  };
}
