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
                    "Himali Joshi's Musical Band",
                    "Himali Joshi Singer",
                    "Hemali Joshi",
                    "Himani Joshi",
                    "Vadodara Singer",
                    "Best Singer in Vadodara",
                    "Best Music Artist in Vadodara",
                    "Best Music Artist",
                    "Wedding Singer in Vadodara",
                    "Wedding Musician Vadodara",
                    "Wedding Artist Singer",
                    "Affordable Music Singer Vadodara",
                    "Best Wedding Singer in Vadodara",
                    "Wedding Organiser Singer Gujarat",
                    "Lagan Sangeet Singer Vadodara",
                    "Corporate Event Singer Vadodara",
                    "Wedding Concert Singer",
                    "Top Singer Artist",
                    "Musician Top Singer Artist",
                    "Affordable Singer in Vadodara",
                    "Best Playback Singer in Vadodara",
                    "Top Garba Singer in Gujarat",
                ],
                "description": "Himali Joshi is a celebrated Vadodara singer, musician, and top singer artist, widely recognized as the best singer and wedding singer in Vadodara and Gujarat. Known for Bollywood playback, Sangeet nights, wedding concerts, and traditional Garba, she offers affordable singer booking packages for weddings, wedding organizers, and corporate events across India and globally.",
                "url": SITE_URL,
                "image": `${SITE_URL}/icon.png`,
                "telephone": "+91-6359012805",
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
                    "https://www.facebook.com/himali.joshi.2025",
                    "https://www.instagram.com/singer_himali_joshi_14",
                    "https://www.youtube.com/channel/UCvyI4RHfXex8nchIYopXLOQ",
                    "https://www.youtube.com/@himalijoshi9314",
                ],
                "address": {
                    "@type": "PostalAddress",
                    "streetAddress": "Ambalal Park, Waghodia Rd, Vallabh Vatika society, Waghodia",
                    "addressLocality": "Vadodara",
                    "addressRegion": "Gujarat",
                    "postalCode": "390019",
                    "addressCountry": "IN",
                },
                "contactPoint": {
                    "@type": "ContactPoint",
                    "contactType": "bookings",
                    "telephone": "+91-6359012805",
                    "email": "inquiry.himalijoshi@gmail.com",
                    "url": `${SITE_URL}/contact`,
                    "availableLanguage": ["English", "Hindi", "Gujarati"],
                },
                "jobTitle": [
                    "Playback Singer",
                    "Wedding Singer",
                    "Wedding Artist Singer",
                    "Wedding Musician",
                    "Garba Singer",
                    "Navratri Singer in Vadodara",
                    "Gujarati Singer in Vadodara",
                    "Bhajan Singer in Vadodara",
                    "Female Singer in Vadodara",
                    "Corporate Event Singer",
                    "Voice Artist",
                    "Live Performer",
                ],
                "knowsAbout": [
                    "Classical Music",
                    "Vocal Training",
                    "Performance Arts",
                    "Indian Music",
                    "Garba Events",
                    "Lagna Geet & Traditional Gujarati Wedding Songs",
                    "Lagan Sangeet & Wedding Sangeet Performances",
                    "Corporate Event Singer & Live Gala Shows",
                    "Bollywood Soundtrack",
                    "Live Orchestra & Instrumental Performances",
                    "Live Sound Equipment & Stage Setup",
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
                "@type": "EntertainmentBusiness",
                "@id": `${SITE_URL}/#localbusiness`,
                "name": "Himali Joshi's Musical Band",
                "alternateName": [
                    "Himali Joshi",
                    "Himali Joshi - Singer & Live Performer in Vadodara",
                    "Best Wedding Singer in Vadodara",
                ],
                "url": SITE_URL,
                "hasMap": "https://share.google/UWdRMoZbb8NPWrZ2O",
                "image": `${SITE_URL}/icon.png`,
                "telephone": "+91-6359012805",
                "email": "inquiry.himalijoshi@gmail.com",
                "priceRange": "₹₹",
                "address": {
                    "@type": "PostalAddress",
                    "streetAddress": "Ambalal Park, Waghodia Rd, Vallabh Vatika society, Waghodia",
                    "addressLocality": "Vadodara",
                    "addressRegion": "Gujarat",
                    "postalCode": "390019",
                    "addressCountry": "IN",
                },
                "geo": {
                    "@type": "GeoCoordinates",
                    "latitude": 22.3072,
                    "longitude": 73.1812,
                },
                "openingHoursSpecification": [
                    {
                        "@type": "OpeningHoursSpecification",
                        "dayOfWeek": [
                            "Monday",
                            "Tuesday",
                            "Wednesday",
                            "Thursday",
                            "Friday",
                            "Saturday",
                        ],
                        "opens": "10:00",
                        "closes": "19:00",
                    },
                ],
                "sameAs": [
                    "https://share.google/UWdRMoZbb8NPWrZ2O",
                    "https://www.facebook.com/himali.joshi.2025",
                    "https://www.instagram.com/singer_himali_joshi_14",
                    "https://www.youtube.com/channel/UCvyI4RHfXex8nchIYopXLOQ",
                    "https://www.youtube.com/@himalijoshi9314",
                ],
            },
            {
                "@type": "Service",
                "@id": `${SITE_URL}/#wedding-singer-service`,
                "name": "Wedding Singer & Live Wedding Concert Performer in Vadodara & Gujarat",
                "serviceType": "Female Singer in Vadodara, Wedding Singer, Sangeet Singer, Lagan Sangeet, Lagna Geet Singer, Live Band for Wedding, Orchestra for Wedding, Musical Group, Bhajan Singer & Corporate Event Singer",
                "provider": { "@id": `${SITE_URL}/#artist` },
                "description": "Book the best wedding singer, wedding musician, and best music artist in Vadodara and Gujarat for luxury weddings, Sangeet nights, Mehndi, Haldi, wedding Garba, wedding receptions, and wedding organizer concerts with affordable music singer packages near you.",
                "areaServed": [
                    { "@type": "City", "name": "Vadodara" },
                    { "@type": "City", "name": "Ahmedabad" },
                    { "@type": "City", "name": "Surat" },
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
                                "name": "Wedding Singer in Vadodara & Gujarat (Lagan Sangeet, Lagna Geet, Reception, Corporate Events & Garba)",
                            },
                        },
                        {
                            "@type": "Offer",
                            "itemOffered": {
                                "@type": "Service",
                                "name": "Wedding Organiser Singer, Live Orchestra & Sound Setup",
                            },
                        },
                        {
                            "@type": "Offer",
                            "itemOffered": {
                                "@type": "Service",
                                "name": "Affordable Music Singer & Garba Performer Packages in Vadodara",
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
