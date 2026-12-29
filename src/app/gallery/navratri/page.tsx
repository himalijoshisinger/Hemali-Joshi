import type { Metadata } from "next";
import Footer from "@/components/Footer";
import FaqSection from "@/components/FaqSection";
import JsonLd from "@/components/JsonLd";
import Image from "next/image";
import Link from "next/link";
import { buildBreadcrumbSchema, buildPageMetadata, SITE_URL } from "@/utils/seo";

export const metadata: Metadata = buildPageMetadata({
    title: "Best Garba Singer in Vadodara & Gujarat | Navratri & Wedding Garba Performer",
    description: "Book Himali Joshi, a celebrated Garba singer in Vadodara and top folk artist in Gujarat. Available for Navratri Mahotsav, wedding Garba nights, Dakla, Lagna Geet & live orchestra concerts.",
    path: "/gallery/navratri",
    keywords: [
        "Garba singer in vadodara",
        "Best garba singer in vadodara",
        "Best garba singer in gujarat",
        "Navratri singer vadodara",
        "Wedding garba singer vadodara",
        "Gujarati folk singer vadodara",
        "Gujarati singer in vadodara",
        "Dakla fame girl Himali Joshi",
        "Lagna Geet singer in vadodara",
    ],
});

const navratriImages = [
    { src: "/Navratri/Nav 1.jpeg", alt: "Best Garba singer in Vadodara Himali Joshi performing live during Navratri" },
    { src: "/Navratri/Nav 2.jpeg", alt: "Traditional Gujarati Garba night live concert by Vadodara singer Himali Joshi" },
    { src: "/Navratri/Nav 3.jpeg", alt: "Navratri singer in Vadodara performing Dakla and folk Garba on stage" },
    { src: "/assets/garba3.png", alt: "High energy wedding Garba and Navratri performance in Gujarat" },
    { src: "/Navratri/Nav 4.jpeg", alt: "Top female Garba singer in Gujarat entertaining thousands of Garba lovers" },
    { src: "/Navratri/Nav 5.jpeg", alt: "Live Gujarati folk and Garba orchestra performance in Vadodara" },
    { src: "/Navratri/Nav 6.jpeg", alt: "Himali Joshi performing traditional Mataji Garba and Dakla in Gujarat" },
    { src: "/assets/garba4.png", alt: "Wedding Garba and Sangeet singer in Vadodara live stage moment" },
    { src: "/Navratri/Nav 7.jpeg", alt: "Navratri Garba concert by Himali Joshi's Musical Band in Vadodara" },
];

const NAVRATRI_FAQS = [
    {
        question: "Who is a top Garba singer in Vadodara for Navratri and wedding Garba nights?",
        answer: "Himali Joshi (widely known as the 'Dakla Fame Girl' and leader of Himali Joshi's Musical Band in Vadodara) is a leading Garba and Gujarati folk singer performing at Navratri Mahotsavs, temple events, and luxury wedding Garba nights across Vadodara, Gujarat, and internationally.",
    },
    {
        question: "Can we book Himali Joshi for wedding Garba, Lagna Geet, and traditional Gujarati nights?",
        answer: "Yes. Along with Navratri Garba concerts, Himali Joshi performs authentic Gujarati Lagna Geet, traditional wedding Garba, and folk sets with a live orchestra and full sound setup.",
    },
    {
        question: "How do event organizers book a Garba night in Vadodara or Gujarat?",
        answer: "Event organizers and families can check Navratri or wedding Garba booking availability by calling +91 6359012805, emailing inquiry.himalijoshi@gmail.com, or submitting the Contact page booking form.",
    },
    {
        question: "What Garba, Dakla, and Gujarati folk repertoire does Himali Joshi perform in Vadodara?",
        answer: "Known for Chotila Dakla, 3 Taali Nonstop Garba, He Maa No Garbo, traditional Mataji Garba, Lagna Geet, and high-energy Dandiya Nights, Himali Joshi's Musical Band performs with full live orchestra and sound equipment across Vadodara and Gujarat.",
    },
];

export default function NavratriGalleryPage() {
    const navratriSchema = {
        "@context": "https://schema.org",
        "@graph": [
            buildBreadcrumbSchema([
                { name: "Home", path: "/" },
                { name: "Gallery", path: "/gallery" },
                { name: "Garba & Navratri Singer Vadodara", path: "/gallery/navratri" },
            ]),
            {
                "@type": "Service",
                "@id": `${SITE_URL}/gallery/navratri#garba-service`,
                name: "Garba Singer & Navratri Live Concert Performer in Vadodara",
                serviceType: "Navratri Garba Singer, Wedding Garba, Dakla & Gujarati Folk Orchestra",
                provider: { "@id": `${SITE_URL}/#localbusiness` },
                areaServed: [
                    { "@type": "City", name: "Vadodara" },
                    { "@type": "State", "name": "Gujarat" },
                    { "@type": "Country", name: "India" },
                ],
            },
            {
                "@type": "ImageGallery",
                "@id": `${SITE_URL}/gallery/navratri#gallery`,
                name: "Garba & Navratri Performances by Himali Joshi in Vadodara",
                url: `${SITE_URL}/gallery/navratri`,
                primaryImageOfPage: {
                    "@type": "ImageObject",
                    url: `${SITE_URL}/assets/splash-full.jpg`,
                    caption: "Himali Joshi — Garba Singer in Vadodara",
                },
                about: { "@id": `${SITE_URL}/#artist` },
                associatedMedia: navratriImages.map((img) => ({
                    "@type": "ImageObject",
                    contentUrl: `${SITE_URL}${encodeURI(img.src)}`,
                    description: img.alt,
                })),
            },
        ],
    };

    return (
        <main className="bg-black min-h-screen text-white pt-32 pb-0">
            <JsonLd id="navratri-gallery-schema" data={navratriSchema} />
            <div className="w-full px-4 md:px-8 max-w-[1600px] mx-auto">
                {/* Header Section */}
                <div className="mb-16 text-center relative flex flex-col items-center">
                    <Link href="/gallery" className="absolute left-2 md:left-0 top-1/2 -translate-y-1/2 flex items-center gap-2 text-gold/60 hover:text-gold transition-colors group">
                        <span className="group-hover:-translate-x-1 transition-transform">←</span>
                        <span className="hidden md:inline tracking-widest text-sm font-bold uppercase">Back to Hub</span>
                    </Link>

                    <h1 className="font-serif text-4xl md:text-6xl mb-6 tracking-tighter uppercase">
                        NAVRATRI <span className="text-gold italic ml-4 font-allura normal-case tracking-normal">Nights</span>
                    </h1>
                    <div className="h-px w-24 bg-gradient-to-r from-transparent via-gold to-transparent" />
                    <p className="mt-6 max-w-2xl text-sm md:text-base text-gray-300 leading-relaxed">
                        Experience authentic Gujarati folk, Dakla, Lagna Geet, and high-energy Garba with <strong className="text-white">Garba singer in Vadodara</strong> Himali Joshi — performing across Vadodara, Gujarat, and international Navratri stages.
                    </p>
                </div>

                <div className="flex flex-col md:flex-row items-center gap-6 rounded-2xl border border-gold/25 bg-[#0a0a0a] p-6 text-left mb-12 max-w-4xl mx-auto">
                    <div className="relative w-32 h-32 md:w-40 md:h-40 rounded-xl overflow-hidden flex-shrink-0 border border-gold/30">
                        <Image
                            src="/assets/splash-full.jpg"
                            alt="Himali Joshi - Garba Singer in Vadodara, Navratri & Dakla Performer"
                            fill
                            sizes="160px"
                            className="object-cover"
                        />
                    </div>
                    <div>
                        <h2 className="font-serif text-2xl text-gold mb-2">Himali Joshi — Garba &amp; Navratri Singer in Vadodara</h2>
                        <p className="text-gray-300 text-sm leading-relaxed">
                            Known as the <strong>Dakla Fame Girl</strong> of Gujarat, <strong>Himali Joshi</strong> leads Navratri Garba Mahotsavs, Chotila Dakla nights, 3 Taali Garba, and luxury wedding Garba celebrations across Vadodara, Gujarat, and UK Pre-Navratri tours.
                        </p>
                    </div>
                </div>

                {/* Pure CSS Masonry Grid */}
                <div className="columns-1 sm:columns-2 md:columns-3 gap-6 mb-20">
                    {navratriImages.map((item, index) => (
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

                <section className="max-w-5xl mx-auto mb-16 rounded-3xl border border-white/10 bg-[#0a0a0a] p-8 md:p-12 text-center space-y-6">
                    <h2 className="font-serif text-2xl md:text-4xl text-white">
                        Book a <span className="text-gold italic">Garba, Navratri &amp; Lagna Geet</span> Singer in Vadodara
                    </h2>
                    <p className="text-gray-300 text-sm md:text-base leading-relaxed max-w-3xl mx-auto">
                        Renowned as the <strong>&ldquo;Dakla Fame Girl&rdquo;</strong>, <strong>Garba singer in Vadodara</strong> and <strong>Gujarati singer</strong> Himali Joshi brings electrifying traditional Garba, <strong>Lagna Geet</strong>, Mataji&apos;s devotional songs, and wedding Garba energy with a full live orchestra and musical group for Navratri grounds, corporate celebrations, and family weddings.
                    </p>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-left pt-2">
                        <div className="rounded-2xl border border-white/10 bg-black/50 p-5">
                            <h3 className="font-serif text-lg text-gold mb-2">Navratri Grounds &amp; UK Tours</h3>
                            <p className="text-xs md:text-sm text-gray-300">Nonstop 3 Taali Garba, Dandiya Raas, and cultural Navratri Mahotsavs across Vadodara, Gujarat &amp; London.</p>
                        </div>
                        <div className="rounded-2xl border border-white/10 bg-black/50 p-5">
                            <h3 className="font-serif text-lg text-gold mb-2">Chotila Dakla &amp; Mataji Garba</h3>
                            <p className="text-xs md:text-sm text-gray-300">Authentic Chotila Dakla, He Maa No Garbo, and soulful Gujarati folk sets with live percussion.</p>
                        </div>
                        <div className="rounded-2xl border border-white/10 bg-black/50 p-5">
                            <h3 className="font-serif text-lg text-gold mb-2">Wedding Garba &amp; Sangeet</h3>
                            <p className="text-xs md:text-sm text-gray-300">Custom family wedding Garba nights coordinated with our <Link href="/wedding-singer-vadodara" className="text-gold underline">Vadodara wedding singer</Link> &amp; <Link href="/gallery/wedding" className="text-gold underline">wedding musician</Link> band.</p>
                        </div>
                    </div>
                    <div>
                        <Link
                            href="/contact#contact"
                            className="inline-block px-8 py-3 bg-gradient-to-r from-gold to-amber text-black rounded-full font-bold uppercase tracking-wider text-xs md:text-sm hover:brightness-110 transition-all"
                        >
                            Book Navratri or Wedding Garba
                        </Link>
                    </div>
                </section>

                <FaqSection
                    id="navratri-faq-schema"
                    headingPrefix="Garba Singer"
                    headingAccent="FAQs"
                    items={NAVRATRI_FAQS}
                />
            </div>

            <Footer />
        </main>
    );
}
