import type { Metadata } from "next";
import Gallery from "@/components/Gallery";
import Footer from "@/components/Footer";
import JsonLd from "@/components/JsonLd";
import { buildBreadcrumbSchema, buildPageMetadata, SITE_URL } from "@/utils/seo";

export const metadata: Metadata = buildPageMetadata({
    title: "Gallery | Garba Singer & Wedding Singer in Vadodara | Best Music Artist",
    description: "Explore live concert, Garba, and wedding performance photos of Himali Joshi — Garba singer in Vadodara, wedding singer near you, wedding musician, and best music artist in Vadodara.",
    path: "/gallery",
    keywords: [
        "Garba singer in vadodara",
        "Wedding singer near me",
        "Best music artist in vadodara",
        "Wedding musician",
        "Wedding singer in vadodara",
        "Professional Live Performer in Vadodara",
        "Himali Joshi Gallery",
    ],
});

export default function GalleryPage() {
    const schema = {
        "@context": "https://schema.org",
        "@graph": [
            buildBreadcrumbSchema([
                { name: "Home", path: "/" },
                { name: "Gallery", path: "/gallery" },
            ]),
            {
                "@type": "CollectionPage",
                "@id": `${SITE_URL}/gallery#collection`,
                name: "Himali Joshi Performance Gallery — Garba Singer, Wedding Singer & Best Music Artist in Vadodara",
                url: `${SITE_URL}/gallery`,
                about: { "@id": `${SITE_URL}/#artist` },
            },
        ],
    };

    return (
        <main className="bg-black min-h-screen text-white pt-24">
            <JsonLd id="gallery-schema" data={schema} />
            {/* Reusing the responsive Gallery component */}
            <Gallery />
            <Footer />
        </main >
    );
}
