import type { Metadata } from "next";
import NewsContent from "./NewsContent";
import JsonLd from "@/components/JsonLd";
import { buildBreadcrumbSchema, buildPageMetadata, SITE_URL } from "@/utils/seo";

export const metadata: Metadata = buildPageMetadata({
    title: "Himali's Buzz | Top 5 Singer in Gujarat Media & Press Features",
    description: "Stay updated with news, Divya Bhaskar UK Garba coverage, podcasts, and media features of Himali Joshi — best singer and music artist in Vadodara, Gujarat.",
    path: "/himalis-buzz",
    keywords: [
        "Top 5 Singer in Gujarat",
        "Himali Joshi News",
        "Divya Bhaskar UK Himali Joshi",
        "Best Singer Vadodara News",
        "Garba Singer in Vadodara",
        "Gujarati Singer Feature",
    ],
});

export default function NewsPage() {
    const buzzSchema = {
        "@context": "https://schema.org",
        "@graph": [
            buildBreadcrumbSchema([
                { name: "Home", path: "/" },
                { name: "Himali's Buzz", path: "/himalis-buzz" },
            ]),
            {
                "@type": "VideoObject",
                name: "Divya Bhaskar UK – Himali Joshi Pre-Navratri Garba in London",
                description: "Divya Bhaskar UK Channel coverage of Himali Joshi's Pre-Navratri Gujarati Garba performance in Kingsbury, London.",
                thumbnailUrl: `${SITE_URL}/assets/News/divya_bhaskar_uk_prenavratri.jpg`,
                contentUrl: `${SITE_URL}/assets/News/divya_bhaskar_uk_prenavratri.mp4`,
                uploadDate: "2026-09-29",
            },
        ],
    };

    return (
        <>
            <JsonLd id="himalis-buzz-schema" data={buzzSchema} />
            <NewsContent />
        </>
    );
}
