import type { Metadata } from "next";
import Footer from "@/components/Footer";
import FaqSection from "@/components/FaqSection";
import JsonLd from "@/components/JsonLd";
import Image from "next/image";
import Link from "next/link";
import { buildBreadcrumbSchema, buildPageMetadata, SITE_URL } from "@/utils/seo";

export const metadata: Metadata = buildPageMetadata({
    title: "Wedding Artist Singer & Best Wedding Singer in Vadodara",
    description: "Book Himali Joshi, a premier wedding artist singer, wedding musician & best music artist in Vadodara, Gujarat for Sangeet, Garba, Lagna Geet & live wedding concerts.",
    path: "/gallery/wedding",
    keywords: [
        "Best singer in vadodara",
        "Vadodara singer",
        "Wedding singer in vadodara",
        "Wedding singer near me",
        "Best music artist in vadodara",
        "Affordable music singer vadodara",
        "Wedding musician",
        "Wedding artist singer",
        "Best wedding singer in gujarat",
        "Lagna Geet singer Vadodara",
        "Lagan Sangeet",
        "Lagan Sangeet singer Vadodara",
        "Corporate event singer Vadodara",
        "Wedding orchestra Vadodara",
        "Wedding organiser singer",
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
        question: "Who is the best wedding singer and best music artist in Vadodara for Sangeet & Garba?",
        answer: "Himali Joshi (Himali Joshi's Musical Band, Waghodia, Vadodara) is widely rated among the best singers and music artists in Vadodara & Gujarat, performing live Bollywood, Sufi, Lagna Geet, traditional Gujarati songs, and high-energy Garba for Sangeet nights and receptions.",
    },
    {
        question: "Can I book an affordable music singer and wedding musician near me in Vadodara?",
        answer: "Yes. Serving Waghodia, Alkapuri, Gotri, Akota, Manjalpur, and all of Vadodara & Gujarat, Himali Joshi offers affordable music singer packages ranging from intimate acoustic setups to full live-band wedding orchestra concerts.",
    },
    {
        question: "Do wedding packages include live orchestra, instrumentalists, and sound equipment?",
        answer: "Yes. As an experienced wedding artist singer and musical band, Himali Joshi performs with seasoned instrumentalists and coordinates complete live orchestra and sound equipment requirements directly with families and wedding organizers.",
    },
    {
        question: "How do I check booking availability for wedding dates in Vadodara & Gujarat?",
        answer: "Check booking availability anytime via the Contact page, by calling +91 6359012805 (Mon–Sat, 10am–7pm), or emailing inquiry.himalijoshi@gmail.com with your event date and venue.",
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
                "@type": "Service",
                "@id": `${SITE_URL}/gallery/wedding#wedding-service`,
                name: "Wedding Artist Singer, Wedding Musician & Best Music Artist in Vadodara",
                serviceType: "Wedding Artist Singer, Wedding Singer, Sangeet, Garba, Lagna Geet, Live Orchestra & Wedding Concert",
                provider: { "@id": `${SITE_URL}/#localbusiness` },
                areaServed: [
                    { "@type": "City", "name": "Vadodara" },
                    { "@type": "State", "name": "Gujarat" },
                    { "@type": "Country", "name": "India" },
                ],
            },
            {
                "@type": "ImageGallery",
                "@id": `${SITE_URL}/gallery/wedding#gallery`,
                name: "Wedding Singer Performances by Himali Joshi in Vadodara & Gujarat",
                url: `${SITE_URL}/gallery/wedding`,
                primaryImageOfPage: {
                    "@type": "ImageObject",
                    url: `${SITE_URL}/assets/splash-full.jpg`,
                    caption: "Himali Joshi — Wedding Artist Singer & Wedding Musician in Vadodara",
                },
                description: "Photos of live wedding Sangeet, Garba, Lagna Geet, orchestra, and wedding concert performances by Himali Joshi in Vadodara and Gujarat.",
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
                        Celebrate your Sangeet, Garba, Lagna Geet, or reception with the <strong className="text-white">best singer &amp; music artist in Vadodara</strong> — an experienced <strong className="text-white">wedding artist singer</strong>, <strong className="text-white">wedding musician</strong>, and <strong className="text-white">affordable music singer</strong> available near you across Vadodara &amp; Gujarat.
                    </p>
                </div>

                <div className="flex flex-col md:flex-row items-center gap-6 rounded-2xl border border-gold/25 bg-[#0a0a0a] p-6 text-left mb-12 max-w-4xl mx-auto">
                    <div className="relative w-32 h-32 md:w-40 md:h-40 rounded-xl overflow-hidden flex-shrink-0 border border-gold/30">
                        <Image
                            src="/assets/splash-full.jpg"
                            alt="Himali Joshi - Wedding Artist Singer & Wedding Musician in Vadodara"
                            fill
                            sizes="160px"
                            className="object-cover"
                        />
                    </div>
                    <div>
                        <h2 className="font-serif text-2xl text-gold mb-2">Himali Joshi — Wedding Artist Singer &amp; Wedding Musician</h2>
                        <p className="text-gray-300 text-sm leading-relaxed">
                            Trusted across Vadodara, Gujarat, and destination venues for <strong>Lagan Sangeet, Haldi, Mehndi, Lagna Geet, Wedding Garba, and Receptions</strong>, <strong>Himali Joshi&apos;s Musical Band</strong> delivers soulful Bollywood, Sufi, and Gujarati folk live performances.
                        </p>
                    </div>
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
                        Book the <span className="text-gold italic">Best Music Artist</span> &amp; <span className="text-gold italic">Wedding Musician</span> in Vadodara
                    </h2>
                    <p className="text-gray-300 text-sm md:text-base leading-relaxed">
                        Looking for a <strong>wedding singer near me</strong> or a <strong>Garba singer in Vadodara</strong>? From soulful Bollywood melodies for your <strong>Lagan Sangeet, Sangeet &amp; Haldi</strong> to traditional <strong>Lagna Geet</strong>, energetic <strong>wedding Garba nights</strong>, <strong>corporate event</strong> galas, and full-band <strong>live wedding concerts &amp; orchestra</strong> with complete sound equipment support, <strong>best singer in Vadodara</strong> Himali Joshi (<strong>Himali Joshi&apos;s Musical Band</strong>, Waghodia Rd, Vadodara) brings a tailored musical experience near you across Vadodara, Ahmedabad, Surat, Rajkot, and destination venues worldwide.
                    </p>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-2 text-left text-xs md:text-sm text-gray-300">
                        <div className="rounded-xl border border-white/10 bg-black/50 p-4">
                            <strong className="text-gold block mb-1">Sangeet, Lagna Geet &amp; Reception</strong>
                            Romantic Bollywood hits, Sufi classics, traditional Lagna Geet, and customized playlists.
                        </div>
                        <div className="rounded-xl border border-white/10 bg-black/50 p-4">
                            <strong className="text-gold block mb-1">Wedding Orchestra &amp; Sound Setup</strong>
                            Live wedding musician team with professional instrumentalists and sound equipment coordination.
                        </div>
                        <div className="rounded-xl border border-white/10 bg-black/50 p-4">
                            <strong className="text-gold block mb-1">Affordable Music Singer Packages</strong>
                            Flexible booking availability and packages for families and wedding organizers in Vadodara.
                        </div>
                    </div>
                    <div className="pt-4 flex flex-wrap justify-center gap-4">
                        <Link
                            href="/contact#contact"
                            className="inline-block px-8 py-3 bg-gradient-to-r from-gold to-amber text-black rounded-full font-bold uppercase tracking-wider text-xs md:text-sm hover:brightness-110 transition-all"
                        >
                            Inquire for Wedding Booking
                        </Link>
                        <Link
                            href="/wedding-singer-vadodara"
                            className="inline-block px-8 py-3 border border-gold/40 text-gold rounded-full font-semibold uppercase tracking-wider text-xs md:text-sm hover:bg-gold/10 transition-all"
                        >
                            Wedding Singer &amp; Musician Packages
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
