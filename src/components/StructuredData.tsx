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
                    "Wedding Singer Performances",
                    "Wedding Sangeet & Reception Concerts",
                ],
                "areaServed": [
                    { "@type": "City", "name": "Vadodara" },
                    { "@type": "City", "name": "Ahmedabad" },
                    { "@type": "City", "name": "Surat" },
                    { "@type": "City", "name": "Rajkot" },
                    { "@type": "State", "name": "Gujarat" },
                    { "@type": "Country", "name": "India" },
                ],
            },
            {
                "@type": "Service",
                "@id": `${SITE_URL}/#wedding-singer-service`,
                "name": "Wedding Singer & Live Wedding Concert Performer in Vadodara & Gujarat",
                "serviceType": "Wedding Singer, Sangeet Singer, Wedding Organizer Live Music & Wedding Concert Performer",
                "provider": { "@id": `${SITE_URL}/#artist` },
                "description": "Book the best wedding singer in Vadodara and Gujarat for luxury weddings, Sangeet nights, Mehndi, Haldi, wedding Garba, wedding receptions, and wedding organizer concerts with affordable singer packages.",
                "areaServed": [
                    { "@type": "City", "name": "Vadodara" },
                    { "@type": "State", "name": "Gujarat" },
                    { "@type": "Country", "name": "India" },
                ],
                "hasOfferCatalog": {
                    "@type": "OfferCatalog",
                    "name": "Wedding & Event Singing Services",
                    "itemListElement": [
                        {
                            "@type": "Offer",
                            "itemOffered": {
                                "@type": "Service",
                                "name": "Wedding Singer in Vadodara & Gujarat (Sangeet, Reception & Garba)",
                            },
                        },
                        {
                            "@type": "Offer",
                            "itemOffered": {
                                "@type": "Service",
                                "name": "Wedding Organiser Singer & Live Band Wedding Concert",
                            },
                        },
                        {
                            "@type": "Offer",
                            "itemOffered": {
                                "@type": "Service",
                                "name": "Affordable Wedding & Corporate Event Singer Packages",
                            },
                        },
                    ],
                },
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
