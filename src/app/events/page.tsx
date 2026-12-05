import type { Metadata } from "next";
import VideosContent from "./VideosContent";
import JsonLd from "@/components/JsonLd";
import { buildBreadcrumbSchema, buildPageMetadata, SITE_URL } from "@/utils/seo";

export const metadata: Metadata = buildPageMetadata({
    title: "Wedding Concert & Live Event Singer in Vadodara, Gujarat",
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
    const eventsSchema = {
        "@context": "https://schema.org",
        "@graph": [
            buildBreadcrumbSchema([
                { name: "Home", path: "/" },
                { name: "Live Events & Wedding Concerts", path: "/events" },
            ]),
            {
                "@type": "VideoObject",
                name: "Wedding Vibes - Live Wedding Singer Performance by Himali Joshi",
                description: "Live wedding Sangeet and reception performance highlights by Vadodara singer Himali Joshi.",
                thumbnailUrl: `${SITE_URL}/assets/wedding_vibes.jpg`,
                contentUrl: `${SITE_URL}/assets/Gal/videos/WEDDING%20REEL%20(19-12-2024)-1.MP4`,
                uploadDate: "2024-12-19",
            },
            {
                "@type": "VideoObject",
                name: "Bollywood Night - Live Event Performance by Himali Joshi",
                description: "Live Bollywood acoustic and stage performance by top singer artist Himali Joshi.",
                thumbnailUrl: `${SITE_URL}/assets/player-cover.jpg`,
                contentUrl: `${SITE_URL}/assets/boly.mp4`,
                uploadDate: "2025-01-01",
            },
        ],
    };

    return (
        <>
            <JsonLd id="events-schema" data={eventsSchema} />
            <VideosContent />
        </>
    );
}
