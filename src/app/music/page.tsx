import type { Metadata } from "next";
import MusicContent from "./MusicContent";
import JsonLd from "@/components/JsonLd";
import { buildBreadcrumbSchema, buildPageMetadata } from "@/utils/seo";

export const metadata: Metadata = buildPageMetadata({
    title: "Top Playback Singer in India | Devotional & Garba Singer in Vadodara | Music Creator",
    description: "Listen to original tracks and Bollywood covers by Himali Joshi, a leading playback singer in India, music creator, and top Garba singer in Vadodara.",
    path: "/music",
    keywords: ["Playback Singer in India", "Music Creator", "Garba Singer in Vadodara", "Devotional Singer", "Bollywood Singer", "Best Singer in India"],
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
