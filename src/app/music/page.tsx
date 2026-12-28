import type { Metadata } from "next";
import MusicContent from "./MusicContent";
import JsonLd from "@/components/JsonLd";
import { buildBreadcrumbSchema, buildPageMetadata, SITE_URL } from "@/utils/seo";

export const metadata: Metadata = buildPageMetadata({
    title: "Best Music Artist | Himali Joshi — Vadodara & Playback Singer",
    description: "Discover Himali Joshi, acclaimed best music artist in Vadodara, Garba singer, and Indian playback & wedding artist singer. Stream Bollywood, Garba, Dakla & devotional albums.",
    path: "/music",
    keywords: [
        "Vadodara singer",
        "Best singer in vadodara",
        "Best music artist in vadodara",
        "Best music artist",
        "Garba singer in vadodara",
        "Navratri singer in vadodara",
        "Gujarati singer in vadodara",
        "Bhajan singer in vadodara",
        "Female singer in vadodara",
        "Wedding musician",
        "Wedding artist singer",
        "Playback Singer in India",
        "Music Creator",
        "Devotional Singer",
        "Bollywood Singer",
    ],
});

export default function MusicPage() {
    const schema = {
        "@context": "https://schema.org",
        "@graph": [
            buildBreadcrumbSchema([
                { name: "Home", path: "/" },
                { name: "Music", path: "/music" },
            ]),
            {
                "@type": "CollectionPage",
                "@id": `${SITE_URL}/music#discography`,
                name: "Himali Joshi Music Discography — Best Music Artist & Garba Singer in Vadodara",
                url: `${SITE_URL}/music`,
                about: { "@id": `${SITE_URL}/#artist` },
                description: "Original albums, Garba, Dakla, devotional bhajans, and Bollywood covers by Vadodara music artist Himali Joshi.",
            },
        ],
    };

    return (
        <>
            <JsonLd id="music-breadcrumb" data={schema} />
            <MusicContent />
        </>
    );
}
