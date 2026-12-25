import type { Metadata } from "next";
import HomeContent from "./HomeContent";

export const metadata: Metadata = {
  title: "Himali Joshi | Best Singer & Wedding Artist in Vadodara",
  description: "Book Himali Joshi, best singer & wedding music artist in Vadodara, Gujarat for Sangeet, Garba, receptions & live events.",
  keywords: [
    "wedding singer near me",
    "wedding singer in vadodara",
    "best music artist",
    "best music artist in vadodara",
    "near music artist vadodara",
    "music artist near me vadodara",
    "affordable music singer vadodara",
    "wedding musician",
    "wedding artist singer",
    "best singer in vadodara",
    "Vadodara singer",
    "Affordable singer",
    "Top singer artist",
    "Musician top singer artist",
    "Garba Singer Vadodara",
    "Lagan Sangeet",
    "Lagan Sangeet Singer Vadodara",
    "Corporate Event Singer Vadodara",
    "Event Singer in Gujarat",
  ],
  alternates: {
    canonical: "/",
    languages: {
      "en-IN": "https://www.himalijoshi.com/",
      "x-default": "https://www.himalijoshi.com/",
    },
  },
  openGraph: {
    title: "Himali Joshi | Best Singer & Wedding Artist in Vadodara",
    description: "Book Himali Joshi, best singer & wedding music artist in Vadodara, Gujarat for Sangeet, Garba, receptions & live events.",
    url: "/",
    images: [
      {
        url: "/assets/splash-full.jpg",
        width: 1200,
        height: 800,
        alt: "Himali Joshi — Best Singer & Music Artist in Vadodara",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Himali Joshi | Best Singer & Wedding Artist in Vadodara",
    description: "Book Himali Joshi, best singer & wedding music artist in Vadodara, Gujarat for Sangeet, Garba, receptions & live events.",
    images: ["/assets/splash-full.jpg"],
  },
};

export default function Home() {
  return <HomeContent />;
}
