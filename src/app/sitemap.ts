import { MetadataRoute } from "next";
import { SITE_URL } from "@/utils/seo";

const SITEMAP_ROUTES: Array<{
  path: string;
  changeFrequency: MetadataRoute.Sitemap[number]["changeFrequency"];
  priority: number;
}> = [
  { path: "", changeFrequency: "monthly", priority: 1 },
  { path: "/about", changeFrequency: "monthly", priority: 0.8 },
  { path: "/music", changeFrequency: "weekly", priority: 0.9 },
  { path: "/tours", changeFrequency: "weekly", priority: 0.9 },
  { path: "/events", changeFrequency: "weekly", priority: 0.8 },
  { path: "/himalis-buzz", changeFrequency: "weekly", priority: 0.7 },
  { path: "/gallery", changeFrequency: "monthly", priority: 0.7 },
  { path: "/gallery/albums", changeFrequency: "monthly", priority: 0.6 },
  { path: "/gallery/brands", changeFrequency: "monthly", priority: 0.6 },
  { path: "/gallery/celebrities", changeFrequency: "monthly", priority: 0.6 },
  { path: "/gallery/concerts", changeFrequency: "monthly", priority: 0.6 },
  { path: "/gallery/navratri", changeFrequency: "monthly", priority: 0.6 },
  { path: "/gallery/wedding", changeFrequency: "monthly", priority: 0.6 },
  { path: "/contact", changeFrequency: "monthly", priority: 0.8 },
];

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();

  return SITEMAP_ROUTES.map(({ path, changeFrequency, priority }) => ({
    url: `${SITE_URL}${path}`,
    lastModified,
    changeFrequency,
    priority,
  }));
}
