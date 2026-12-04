import type { Metadata } from "next";
import HomeContent from "./HomeContent";

export const metadata: Metadata = {
  title: "Himali Joshi | Singer | Performer | Musician",
  description: "Book Himali Joshi, the best singer in Vadodara and a top playback & Garba artist in Gujarat. Available for events, weddings, and international bookings across India and globally.",
  keywords: ["Best Singer in Vadodara", "Top 5 Singer in Gujarat", "Playback Singer India", "Garba Singer Vadodara", "Event Singer in Gujarat", "International Booking Singer from India", "Top Singer in Gujarat"],
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "Himali Joshi | Singer | Performer | Musician",
    description: "Book Himali Joshi, the best singer in Vadodara and a top playback & Garba artist in Gujarat. Available for events, weddings, and international bookings across India and globally.",
    url: "/",
  },
};

export default function Home() {
  return <HomeContent />;
}
