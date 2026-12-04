import Script from "next/script";
import { SITE_URL } from "@/utils/seo";

export default function StructuredData() {
    const structuredData = {
        "@context": "https://schema.org",
        "@graph": [
            {
                "@type": "WebSite",
                "@id": `${SITE_URL}/#website`,
                "url": SITE_URL,
                "name": "Himali Joshi Official",
                "inLanguage": "en-IN",
            },
            {
                "@type": "MusicGroup",
                "@id": `${SITE_URL}/#artist`,
                "name": "Himali Joshi",
                "alternateName": [
                    "Himali Joshi Singer",
                    "Vadodara Singer",
                    "Best Singer in Vadodara",
                    "Top Singer Artist",
                    "Musician Top Singer Artist",
                    "Affordable Singer in Vadodara",
                    "Best Playback Singer in Vadodara",
                    "Top Garba Singer in Gujarat",
                ],
                "description": "Himali Joshi is a celebrated Vadodara singer, musician, and top singer artist, widely recognized as the best singer in Vadodara and Gujarat. Known for Bollywood playback, traditional Garba, and Sufi music, she offers affordable singer booking packages for weddings, live concerts, and corporate events across India and globally.",
                "url": SITE_URL,
                "image": `${SITE_URL}/icon.png`,
                "email": "inquiry.himalijoshi@gmail.com",
                "genre": [
                    "Bollywood",
                    "Indian Classical",
                    "Sufi",
                    "Traditional",
                    "Garba",
                    "Gujarati Folk",
                ],
                "sameAs": [
                    "https://www.instagram.com/himalijoshiofficial",
                    "https://www.facebook.com/himalijoshiofficial",
                    "https://www.youtube.com/@himalijoshiofficial",
                ],
                "address": {
                    "@type": "PostalAddress",
                    "addressLocality": "Vadodara",
                    "addressRegion": "Gujarat",
                    "addressCountry": "India",
                },
                "contactPoint": {
                    "@type": "ContactPoint",
                    "contactType": "bookings",
                    "email": "inquiry.himalijoshi@gmail.com",
                    "url": `${SITE_URL}/contact`,
                },
                "jobTitle": [
                    "Playback Singer",
                    "Garba Singer",
                    "Voice Artist",
                    "Live Performer",
                ],
                "knowsAbout": [
                    "Classical Music",
                    "Vocal Training",
                    "Performance Arts",
                    "Indian Music",
                    "Garba Events",
                    "Bollywood Soundtrack",
                    "Studio Recording",
                ],
            },
        ],
    };

    return (
        <Script
            id="structured-data"
            type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />
    );
}
