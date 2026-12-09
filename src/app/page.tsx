import type { Metadata } from "next";
import HomeContent from "./HomeContent";

export const metadata: Metadata = {
  title: "Himali Joshi | Best Singer & Music Artist in Vadodara | Wedding Singer",
  description: "Book Himali Joshi, the best singer and best music artist in Vadodara, Gujarat. Trusted wedding singer, wedding musician, and affordable music singer in Vadodara for Sangeet, Garba, receptions, and live concerts near you.",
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
  },
  openGraph: {
    title: "Himali Joshi | Best Singer & Music Artist in Vadodara | Wedding Singer",
    description: "Book Himali Joshi, the best singer and best music artist in Vadodara. Trusted wedding musician and affordable music singer in Vadodara for weddings, Garba, and live events.",
    url: "/",
  },
};

export default function Home() {
  return <HomeContent />;
}
