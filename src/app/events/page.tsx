import type { Metadata } from "next";
import VideosContent from "./VideosContent";
import { buildPageMetadata } from "@/utils/seo";

export const metadata: Metadata = buildPageMetadata({
    title: "Wedding Concert & Live Event Singer in Vadodara, Gujarat | Himali Joshi",
    description: "Book the best wedding singer and live wedding concert performer in Vadodara and Gujarat. Trusted by wedding organizers for Sangeet, Garba, receptions, and corporate events.",
    path: "/events",
    keywords: [
        "Wedding singer in Vadodara",
        "Best wedding singer in Gujarat",
        "Wedding concert singer",
        "Wedding organiser singer",
        "Event Singer in Gujarat",
        "Live Show Singer",
        "Wedding Singer in India",
        "Bollywood Singer for Events",
        "International Booking Singer from India",
    ],
});

export default function EventsPage() {
    return <VideosContent />;
}
