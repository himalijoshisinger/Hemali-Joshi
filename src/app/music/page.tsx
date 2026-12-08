import type { Metadata } from "next";
import MusicContent from "./MusicContent";
import JsonLd from "@/components/JsonLd";
import { buildBreadcrumbSchema, buildPageMetadata } from "@/utils/seo";

export const metadata: Metadata = buildPageMetadata({
    title: "Best Music Artist in Vadodara | Garba Singer & Wedding Musician",
    description: "Listen to Himali Joshi, a celebrated best music artist in Vadodara, Garba singer in Vadodara, and wedding musician. Stream Bollywood, Garba, Dakla, and devotional albums across India & globally.",
    path: "/music",
    keywords: [
        "Best music artist in vadodara",
        "Best music artist",
        "Garba singer in vadodara",
        "Wedding musician",
        "Playback Singer in India",
        "Music Creator",
        "Devotional Singer",
        "Bollywood Singer",
        "Best singer in vadodara",
    ],
});

export default function MusicPage() {
    const schema = {
        "@context": "https://schema.org",
        ...buildBreadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Music", path: "/music" },
        ]),
    };

    return (
        <>
            <JsonLd id="music-breadcrumb" data={schema} />
            <MusicContent />
        </>
    );
}
