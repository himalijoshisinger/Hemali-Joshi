import { MetadataRoute } from "next";
import { SITE_URL } from "@/utils/seo";

const SITEMAP_ROUTES: Array<{
  path: string;
  changeFrequency: MetadataRoute.Sitemap[number]["changeFrequency"];
  priority: number;
  images?: string[];
}> = [
    {
      path: "",
      changeFrequency: "weekly",
      priority: 1,
      images: [`${SITE_URL}/assets/splash-full.jpg`],
    },
    {
      path: "/wedding-singer-vadodara",
      changeFrequency: "weekly",
      priority: 0.95,
      images: [`${SITE_URL}/assets/splash-full.jpg`, `${SITE_URL}/Wedding/Wed%201.jpeg`, `${SITE_URL}/assets/wedding1.png`],
    },
    {
      path: "/gallery/wedding",
      changeFrequency: "weekly",
      priority: 0.9,
      images: [
        `${SITE_URL}/assets/splash-full.jpg`,
        `${SITE_URL}/Wedding/Wed%201.jpeg`,
        `${SITE_URL}/Wedding/wed%202.jpeg`,
        `${SITE_URL}/Wedding/wed%203.jpeg`,
        `${SITE_URL}/Wedding/wed%204.jpeg`,
      ],
    },
    { path: "/contact", changeFrequency: "weekly", priority: 0.9, images: [`${SITE_URL}/assets/splash-full.jpg`] },
    { path: "/about", changeFrequency: "monthly", priority: 0.9, images: [`${SITE_URL}/assets/splash-full.jpg`] },
    { path: "/music", changeFrequency: "weekly", priority: 0.9, images: [`${SITE_URL}/assets/splash-full.jpg`] },
    { path: "/tours", changeFrequency: "weekly", priority: 0.9, images: [`${SITE_URL}/assets/splash-full.jpg`] },
    { path: "/events", changeFrequency: "weekly", priority: 0.9, images: [`${SITE_URL}/assets/splash-full.jpg`] },
    { path: "/himalis-buzz", changeFrequency: "weekly", priority: 0.7, images: [`${SITE_URL}/assets/splash-full.jpg`] },
    { path: "/gallery", changeFrequency: "monthly", priority: 0.7, images: [`${SITE_URL}/assets/splash-full.jpg`] },
    {
      path: "/gallery/navratri",
      changeFrequency: "weekly",
      priority: 0.9,
      images: [
        `${SITE_URL}/assets/splash-full.jpg`,
        `${SITE_URL}/Navratri/Nav%201.jpeg`,
        `${SITE_URL}/Navratri/Nav%202.jpeg`,
        `${SITE_URL}/Navratri/Nav%203.jpeg`,
      ],
    },
    { path: "/gallery/concerts", changeFrequency: "monthly", priority: 0.7, images: [`${SITE_URL}/assets/splash-full.jpg`, `${SITE_URL}/Concert/con%201.jpeg`] },
    { path: "/gallery/albums", changeFrequency: "monthly", priority: 0.6 },
    { path: "/gallery/brands", changeFrequency: "monthly", priority: 0.6 },
    { path: "/gallery/celebrities", changeFrequency: "monthly", priority: 0.6 },
  ];

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();

  return SITEMAP_ROUTES.map(({ path, changeFrequency, priority, images }) => ({
    url: `${SITE_URL}${path}`,
    lastModified,
    changeFrequency,
    priority,
    ...(images ? { images } : {}),
  }));
}

