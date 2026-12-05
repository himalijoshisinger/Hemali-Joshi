import type { Metadata } from "next";
import Footer from "@/components/Footer";
import Image from "next/image";
import Link from "next/link";
import { buildPageMetadata } from "@/utils/seo";

export const metadata: Metadata = buildPageMetadata({
    title: "Best Wedding Singer in Vadodara & Gujarat | Wedding Concert & Sangeet | Himali Joshi",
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

export default function WeddingGalleryPage() {
    return (
        <main className="bg-black min-h-screen text-white pt-32 pb-0">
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
                <div className="columns-1 sm:columns-2 md:columns-3 gap-6 mb-32">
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
            </div>

            <Footer />
        </main>
    );
}
