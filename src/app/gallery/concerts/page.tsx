import type { Metadata } from "next";
import Footer from "@/components/Footer";
import FaqSection from "@/components/FaqSection";
import JsonLd from "@/components/JsonLd";
import Image from "next/image";
import Link from "next/link";
import { buildBreadcrumbSchema, buildPageMetadata, SITE_URL } from "@/utils/seo";

const CONCERTS_FAQS = [
    {
        question: "Who is a top corporate event singer and live concert performer in Vadodara?",
        answer: "Himali Joshi (Himali Joshi's Musical Band, Waghodia, Vadodara) is a leading corporate event singer and live concert performer in Vadodara & Gujarat, headlining annual corporate galas, dealer meets, product launches, and award nights with Bollywood, Sufi, and Garba sets.",
    },
    {
        question: "Can we book a live band and orchestra for corporate events or weddings in Vadodara?",
        answer: "Yes. Himali Joshi's Musical Band provides complete live band, orchestra, and sound setup coordination for corporate events, luxury weddings, Sangeet nights, and cultural festivals across Vadodara, Ahmedabad, Surat, Mumbai, and internationally.",
    },
    {
        question: "How do corporate event planners book Himali Joshi in Vadodara?",
        answer: "Call +91 6359012805 (Mon–Sat, 10am–7pm), email inquiry.himalijoshi@gmail.com, or submit your event date and venue on the Contact page for a tailored corporate event quote.",
    },
];

export const metadata: Metadata = buildPageMetadata({
    title: "Live Concerts & Corporate Event Singer in Vadodara | Himali Joshi",
    description: "Explore live concert photos of Himali Joshi (Himali Joshi's Musical Band) — best singer, corporate event singer, and live wedding concert performer in Vadodara & Gujarat.",
    path: "/gallery/concerts",
    keywords: [
        "Live concerts Vadodara",
        "Corporate event singer vadodara",
        "Best singer in vadodara",
        "Vadodara singer",
        "Wedding concert singer Gujarat",
        "Live band for wedding in vadodara",
        "Orchestra for wedding in vadodara",
        "Musical group in vadodara",
        "Bhajan singer in vadodara",
        "Live band orchestra Vadodara",
    ],
});

const concertImages = [
    { src: "/Concert/con 1.jpeg", alt: "Live concert performance in Vadodara by best singer Himali Joshi" },
    { src: "/Concert/con 2.jpeg", alt: "Corporate event singer Himali Joshi performing live on stage in Gujarat" },
    { src: "/Concert/con 3.jpeg", alt: "Himali Joshi's Musical Band live orchestra concert night in Vadodara" },
    { src: "/Concert/con 4.jpeg", alt: "Bollywood and Sufi live concert by Vadodara singer Himali Joshi" },
    { src: "/Concert/con 5.jpeg", alt: "Grand cultural festival live concert stage performance in Gujarat" },
    { src: "/Concert/con 6.jpeg", alt: "Live wedding concert and corporate gala performance by Himali Joshi" },
    { src: "/Concert/con 7.jpeg", alt: "Audience cheering during live musical concert in Vadodara Gujarat" },
    { src: "/Concert/con 8.jpeg", alt: "Top female singer in Vadodara performing live on stage with full band" },
    { src: "/Concert/con 9.jpeg", alt: "High-energy live concert highlight by Himali Joshi's Musical Band" },
    { src: "/Concert/con 10.jpeg", alt: "Musical evening and live concert performance in Vadodara by Himali Joshi" },
];

export default function ConcertsGalleryPage() {
    const concertsSchema = {
        "@context": "https://schema.org",
        "@graph": [
            buildBreadcrumbSchema([
                { name: "Home", path: "/" },
                { name: "Gallery", path: "/gallery" },
                { name: "Live Concerts", path: "/gallery/concerts" },
            ]),
            {
                "@type": "ImageGallery",
                "@id": `${SITE_URL}/gallery/concerts#gallery`,
                name: "Live Concerts & Corporate Event Performances by Himali Joshi",
                url: `${SITE_URL}/gallery/concerts`,
                primaryImageOfPage: {
                    "@type": "ImageObject",
                    url: `${SITE_URL}/assets/splash-full.jpg`,
                    caption: "Himali Joshi — Corporate Event Singer & Live Concert Performer in Vadodara",
                },
                about: { "@id": `${SITE_URL}/#artist` },
                associatedMedia: concertImages.map((img) => ({
                    "@type": "ImageObject",
                    contentUrl: `${SITE_URL}${encodeURI(img.src)}`,
                    description: img.alt,
                })),
            },
        ],
    };

    return (
        <main className="bg-black min-h-screen text-white pt-32 pb-0">
            <JsonLd id="concerts-gallery-schema" data={concertsSchema} />
            <div className="w-full px-4 md:px-8 max-w-[1600px] mx-auto">
                {/* Header Section */}
                <div className="mb-16 text-center relative flex flex-col items-center">
                    <Link href="/gallery" className="absolute left-2 md:left-0 top-1/2 -translate-y-1/2 flex items-center gap-2 text-gold/60 hover:text-gold transition-colors group">
                        <span className="group-hover:-translate-x-1 transition-transform">←</span>
                        <span className="hidden md:inline tracking-widest text-sm font-bold uppercase">Back to Hub</span>
                    </Link>

                    <h1 className="font-serif text-4xl md:text-6xl mb-6 tracking-tighter uppercase">
                        LIVE <span className="text-gold italic ml-4 font-allura normal-case tracking-normal">Concerts</span>
                    </h1>
                    <div className="h-px w-24 bg-gradient-to-r from-transparent via-gold to-transparent" />
                    <p className="mt-6 max-w-2xl text-sm md:text-base text-gray-300 leading-relaxed">
                        Highlights from live concerts, corporate annual galas, and musical nights led by <strong className="text-white">Vadodara singer</strong> Himali Joshi and her full live orchestra across Gujarat, India, and internationally.
                    </p>
                </div>

                <div className="flex flex-col md:flex-row items-center gap-6 rounded-2xl border border-gold/25 bg-[#0a0a0a] p-6 text-left mb-12 max-w-4xl mx-auto">
                    <div className="relative w-32 h-32 md:w-40 md:h-40 rounded-xl overflow-hidden flex-shrink-0 border border-gold/30">
                        <Image
                            src="/assets/splash-full.jpg"
                            alt="Himali Joshi - Corporate Event Singer & Live Concert Performer in Vadodara"
                            fill
                            sizes="160px"
                            className="object-cover"
                        />
                    </div>
                    <div>
                        <h2 className="font-serif text-2xl text-gold mb-2">Himali Joshi — Corporate Event &amp; Live Concert Singer</h2>
                        <p className="text-gray-300 text-sm leading-relaxed">
                            Book <strong>Himali Joshi&apos;s Musical Band</strong> as a <strong>corporate event singer in Vadodara</strong>, Ahmedabad, Surat, and across India for annual galas, dealer meets, award nights, and full-orchestra live concerts.
                        </p>
                    </div>
                </div>

                {/* Pure CSS Masonry Grid */}
                <div className="columns-1 sm:columns-2 md:columns-3 gap-6 mb-20">
                    {concertImages.map((item, index) => (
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

                <section className="max-w-4xl mx-auto mb-24 rounded-3xl border border-white/10 bg-[#0a0a0a] p-8 md:p-12 text-center space-y-6">
                    <h2 className="font-serif text-2xl md:text-4xl text-white">
                        Book <span className="text-gold italic">Live Band, Orchestra</span> &amp; Corporate Events in Vadodara
                    </h2>
                    <p className="text-gray-300 text-sm md:text-base leading-relaxed">
                        Looking for a <strong>live band for wedding in Vadodara</strong>, an <strong>orchestra for wedding in Vadodara</strong>, a <strong>musical group in Vadodara</strong>, or a <strong>corporate event singer</strong>? Connect with <strong>Himali Joshi&apos;s Musical Band</strong> for tailored Bollywood, Sufi, Bhajan Sandhya, and Garba concert setups.
                    </p>
                    <div className="flex flex-wrap justify-center gap-4">
                        <a
                            href="tel:+916359012805"
                            className="px-8 py-3 bg-gradient-to-r from-gold to-amber text-black rounded-full font-bold uppercase tracking-wider text-xs md:text-sm hover:brightness-110 transition-all"
                        >
                            Call +91 63590 12805
                        </a>
                        <Link
                            href="/contact#contact"
                            className="px-8 py-3 border border-gold/40 text-gold rounded-full font-semibold uppercase tracking-wider text-xs md:text-sm hover:bg-gold/10 transition-all"
                        >
                            Inquire Now
                        </Link>
                    </div>
                </section>
            </div>

            <FaqSection
                id="concerts-faq-schema"
                headingPrefix="Corporate Event & Concert"
                headingAccent="FAQs"
                items={CONCERTS_FAQS}
            />

            <Footer />
        </main>
    );
}
