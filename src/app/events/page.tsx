import type { Metadata } from "next";
import VideosContent from "./VideosContent";
import JsonLd from "@/components/JsonLd";
import { buildBreadcrumbSchema, buildPageMetadata, SITE_URL } from "@/utils/seo";

export const metadata: Metadata = buildPageMetadata({
    title: "Corporate Event Singer & Wedding Artist Singer in Vadodara | Garba & Lagan Sangeet",
    description: "Book Himali Joshi — top corporate event singer in Vadodara, wedding artist singer, Garba singer, and Lagan Sangeet performer in Gujarat for corporate galas, weddings, and live concerts.",
    path: "/events",
    keywords: [
        "Corporate event singer vadodara",
        "Corporate event singer in vadodara",
        "Corporate event performer Gujarat",
        "Wedding artist singer",
        "Garba singer in vadodara",
        "Lagan Sangeet",
        "Lagan Sangeet singer Vadodara",
        "Wedding singer near me",
        "Best music artist in vadodara",
        "Wedding musician",
        "Wedding singer in Vadodara",
        "Wedding concert singer",
        "Event Singer in Gujarat",
    ],
});

export default function EventsPage() {
    const eventsSchema = {
        "@context": "https://schema.org",
        "@graph": [
            buildBreadcrumbSchema([
                { name: "Home", path: "/" },
                { name: "Corporate Events & Wedding Concerts", path: "/events" },
            ]),
            {
                "@type": "Service",
                "@id": `${SITE_URL}/events#corporate-event-service`,
                name: "Corporate Event Singer & Wedding Artist Singer in Vadodara & Gujarat",
                serviceType: "Corporate Event Singer, Wedding Artist Singer, Lagan Sangeet & Live Concert Performer",
                provider: { "@id": `${SITE_URL}/#localbusiness` },
                description: "Hire corporate event singer and wedding artist singer Himali Joshi in Vadodara and Gujarat for corporate galas, annual nights, dealer meets, and live wedding concerts.",
                areaServed: [
                    { "@type": "City", name: "Vadodara" },
                    { "@type": "City", name: "Ahmedabad" },
                    { "@type": "City", name: "Surat" },
                    { "@type": "State", "name": "Gujarat" },
                    { "@type": "Country", "name": "India" },
                ],
            },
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
