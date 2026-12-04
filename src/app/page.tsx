import type { Metadata } from "next";
import HomeContent from "./HomeContent";

export const metadata: Metadata = {
  title: "Himali Joshi | Best Singer in Vadodara | Top Singer Artist & Musician",
  description: "Book Himali Joshi, a celebrated Vadodara singer, musician, and top singer artist. Known as the best singer in Vadodara with affordable singer packages for weddings, Garba, corporate events, and international shows.",
  keywords: [
    "Vadodara singer",
    "Best singer in Vadodara",
    "Affordable singer",
    "Affordable singer in Vadodara",
    "Top singer artist",
    "Musician top singer artist",
    "Top 5 Singer in Gujarat",
    "Playback Singer India",
    "Garba Singer Vadodara",
    "Event Singer in Gujarat",
    "International Booking Singer from India",
    "Top Singer in Gujarat",
  ],
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "Himali Joshi | Best Singer in Vadodara | Top Singer Artist & Musician",
    description: "Book Himali Joshi, a celebrated Vadodara singer, musician, and top singer artist. Known as the best singer in Vadodara with affordable singer packages for weddings, Garba, and live events.",
    url: "/",
  },
};

export default function Home() {
  return <HomeContent />;
}
