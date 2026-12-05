import type { Metadata } from "next";
import Footer from "@/components/Footer";
import FaqSection from "@/components/FaqSection";
import JsonLd from "@/components/JsonLd";
import Image from "next/image";
import Link from "next/link";
import { buildBreadcrumbSchema, buildPageMetadata, SITE_URL } from "@/utils/seo";

export const metadata: Metadata = buildPageMetadata({
    title: "Best Wedding Singer in Vadodara & Gujarat | Wedding Concert & Sangeet",
    description: "Book Himali Joshi, the best wedding singer in Vadodara and Gujarat for Sangeet, reception, wedding Garba, and live wedding concerts. Trusted by top wedding organizers across Gujarat.",
    path: "/gallery/wedding",
    keywords: [
        "Wedding singer in Vadodara",
        "Best wedding singer in Vadodara",
        "Best wedding singer in Gujarat",
        "Wedding organiser singer",
        "Wedding organizer singer Gujarat",
        "Wedding concert singer Vadodara",
        "Sangeet singer in Vadodara",
        "Affordable wedding singer Gujarat",
    ],
});

const weddingImages = [
    { src: "/Wedding/Wed 1.jpeg", alt: "Best wedding singer in Vadodara Himali Joshi performing live at a grand wedding reception" },
    { src: "/Wedding/wed 2.jpeg", alt: "Wedding singer in Gujarat Himali Joshi performing soulful Bollywood songs at a Sangeet night" },
    { src: "/Wedding/wed 3.jpeg", alt: "Live wedding concert performance in Vadodara by top singer artist Himali Joshi" },
    { src: "/Wedding/wed 4.jpeg", alt: "Wedding organiser singer booking for luxury destination wedding in Gujarat" },
    { src: "/assets/wedding1.png", alt: "Traditional Gujarati wedding Garba and Sangeet singer in Vadodara" },
    { src: "/assets/wedding2.png", alt: "Affordable wedding singer in Vadodara and Gujarat entertaining wedding guests live" },
    { src: "/assets/wedding3.png", alt: "Wedding concert stage performance by Vadodara singer Himali Joshi" },
    { src: "/assets/wedding4.png", alt: "Best female wedding singer in Gujarat performing at a royal wedding celebration" },
    { src: "/assets/wedding5.png", alt: "Live wedding music and Sangeet concert artist in Vadodara Gujarat" },
];

const WEDDING_FAQS = [
    {
        question: "Why book Himali Joshi as a wedding singer in Vadodara & Gujarat?",
        answer: "Himali Joshi blends Bollywood romance, soulful Sufi, and authentic Gujarati wedding Garba with a high-energy live stage presence—making her one of the top choices for families and wedding organizers across Vadodara and Gujarat.",
    },
    {
        question: "What wedding events does Himali Joshi perform at?",
        answer: "She performs live at Sangeet nights, Mehndi & Haldi functions, wedding Garba celebrations, wedding receptions, and grand wedding concerts in Vadodara, Ahmedabad, Surat, Rajkot, and destination wedding venues worldwide.",
    },
    {
        question: "Does she provide affordable wedding singer packages for wedding organizers?",
        answer: "Yes. Tailored packages are available for both intimate family ceremonies and large-scale wedding concerts organized by wedding planners, with flexible solo or full-band sound arrangements.",
    },
];

export default function WeddingGalleryPage() {
    const weddingSchema = {
        "@context": "https://schema.org",
        "@graph": [
            buildBreadcrumbSchema([
                { name: "Home", path: "/" },
                { name: "Gallery", path: "/gallery" },
                { name: "Wedding Singer Gallery", path: "/gallery/wedding" },
            ]),
            {
                "@type": "ImageGallery",
                "@id": `${SITE_URL}/gallery/wedding#gallery`,
                name: "Wedding Singer Performances by Himali Joshi in Vadodara & Gujarat",
                url: `${SITE_URL}/gallery/wedding`,
                description: "Photos of live wedding Sangeet, Garba, reception, and wedding concert performances by Himali Joshi in Vadodara and Gujarat.",
                about: { "@id": `${SITE_URL}/#artist` },
                associatedMedia: weddingImages.map((img) => ({
                    "@type": "ImageObject",
                    contentUrl: `${SITE_URL}${encodeURI(img.src)}`,
                    description: img.alt,
                })),
            },
        ],
    };

    return (
        <main className="bg-black min-h-screen text-white pt-32 pb-0">
            <JsonLd id="wedding-gallery-schema" data={weddingSchema} />
            <div className="w-full px-4 md:px-8 max-w-[1600px] mx-auto">
                {/* Header Section */}
                <div className="mb-16 text-center relative flex flex-col items-center">
                    <Link href="/gallery" className="absolute left-2 md:left-0 top-1/2 -translate-y-1/2 flex items-center gap-2 text-gold/60 hover:text-gold transition-colors group">
                        <span className="group-hover:-translate-x-1 transition-transform">←</span>
                        <span className="hidden md:inline tracking-widest text-sm font-bold uppercase">Back to Hub</span>
                    </Link>

                    <h1 className="font-serif text-4xl md:text-6xl mb-6 tracking-tighter uppercase">
                        WEDDING <span className="text-gold italic ml-4 font-allura normal-case tracking-normal">Stories</span>
                    </h1>
                    <div className="h-px w-24 bg-gradient-to-r from-transparent via-gold to-transparent" />
                    <p className="mt-6 max-w-2xl text-sm md:text-base text-gray-300 leading-relaxed">
                        Celebrate your Sangeet, Garba night, or reception with the <strong className="text-white">best wedding singer in Vadodara &amp; Gujarat</strong> — trusted by leading wedding organizers for unforgettable live wedding concerts.
                    </p>
                </div>

                {/* Pure CSS Masonry Grid */}
                <div className="columns-1 sm:columns-2 md:columns-3 gap-6 mb-20">
                    {weddingImages.map((item, index) => (
                        <div key={index} className="inline-block w-full break-inside-avoid relative group rounded-2xl overflow-hidden bg-white/5 border border-white/10 shadow-2xl cursor-pointer mb-6">
                            <Image
                                src={item.src}
                                alt={item.alt}
                                width={800}
                                height={1200}
                                unoptimized
                                style={{ width: '100%', height: 'auto' }}
                                className="rounded-2xl transition-all duration-700 group-hover:scale-[1.02] shadow-lg"
                            />
                        </div>
                    ))}
                </div>

                {/* Wedding Singer Services Summary for Visitors & Search Engines */}
                <section className="max-w-4xl mx-auto mb-24 rounded-3xl border border-white/10 bg-[#0a0a0a] p-8 md:p-12 text-center space-y-6">
                    <h2 className="font-serif text-2xl md:text-4xl text-white">
                        Book the Best <span className="text-gold italic">Wedding Singer</span> in Vadodara &amp; Gujarat
                    </h2>
                    <p className="text-gray-300 text-sm md:text-base leading-relaxed">
                        From soulful Bollywood melodies for your <strong>Sangeet &amp; Haldi</strong> to high-energy <strong>wedding Garba nights</strong> and grand <strong>live wedding concerts</strong>, Vadodara singer Himali Joshi brings a tailored musical experience for families and leading wedding organizers across Vadodara, Ahmedabad, Surat, Rajkot, and destination venues worldwide.
                    </p>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-2 text-left text-xs md:text-sm text-gray-300">
                        <div className="rounded-xl border border-white/10 bg-black/50 p-4">
                            <strong className="text-gold block mb-1">Sangeet &amp; Reception</strong>
                            Romantic Bollywood hits, Sufi classics, and customized family celebration playlists.
                        </div>
                        <div className="rounded-xl border border-white/10 bg-black/50 p-4">
                            <strong className="text-gold block mb-1">Wedding Garba &amp; Concert</strong>
                            Authentic Gujarati folk &amp; vibrant Garba energy for unforgettable wedding nights.
                        </div>
                        <div className="rounded-xl border border-white/10 bg-black/50 p-4">
                            <strong className="text-gold block mb-1">Affordable Singer Packages</strong>
                            Flexible solo or full-band setups tailored for wedding planners and families.
                        </div>
                    </div>
                    <div className="pt-4">
                        <Link
                            href="/contact#contact"
                            className="inline-block px-8 py-3 bg-gradient-to-r from-gold to-amber text-black rounded-full font-bold uppercase tracking-wider text-xs md:text-sm hover:brightness-110 transition-all"
                        >
                            Inquire for Wedding Booking
                        </Link>
                    </div>
                </section>

                <FaqSection
                    id="wedding-faq-schema"
                    headingPrefix="Wedding Singer"
                    headingAccent="FAQs"
                    items={WEDDING_FAQS}
                />
            </div>

            <Footer />
        </main>
    );
}
