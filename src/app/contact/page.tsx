import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import BookingForm from "@/components/BookingForm";
import Footer from "@/components/Footer";
import FaqSection from "@/components/FaqSection";
import JsonLd from "@/components/JsonLd";
import { Mail, Phone, MapPin } from "lucide-react";
import ThreeDContactCard from "@/components/ThreeDContactCard";
import { buildBreadcrumbSchema, buildPageMetadata, SITE_URL } from "@/utils/seo";

const BOOKING_FAQS = [
    {
        question: "Who is the best wedding singer in Vadodara and Gujarat for Sangeet and live wedding concerts?",
        answer: "Himali Joshi is widely recognized as a top singer artist and one of the best wedding singers in Vadodara and Gujarat. With 500+ global performances, she delivers high-energy live Bollywood, Sufi, and traditional Gujarati Garba sets for Sangeet nights, wedding receptions, and wedding concerts.",
    },
    {
        question: "Can wedding organizers and event planners book Himali Joshi as an affordable music singer in Vadodara?",
        answer: "Yes. Himali Joshi (Himali Joshi's Musical Band) offers transparent, affordable music singer packages in Vadodara, Ahmedabad, Surat, and across Gujarat — customized for intimate acoustic sets, Lagan Sangeet, Garba nights, or full live-band wedding concerts.",
    },
    {
        question: "How do I book Himali Joshi as a singer in Vadodara or for destination weddings?",
        answer: "You can submit the booking form on this page, call management directly at +91 6359012805 (Mon–Sat, 10am–7pm), or email inquiry.himalijoshi@gmail.com with your event date, city, and celebration type for a quick quote within 24 hours.",
    },
    {
        question: "Does Himali Joshi perform outside Vadodara for wedding concerts and corporate events?",
        answer: "Yes. While based in Vadodara, Gujarat, Himali Joshi performs across India (Ahmedabad, Surat, Rajkot, Mumbai, Udaipur, Jaipur) as well as international destinations including the UAE (Dubai), UK, and USA.",
    },
];

export const metadata: Metadata = buildPageMetadata({
    title: "Book Best Singer in Vadodara | Affordable Singer & Top Singer Artist",
    description: "Book Vadodara singer & top music artist Himali Joshi. Recognized as the best singer in Vadodara offering affordable singer packages for weddings, Garba, corporate events, and international shows.",
    path: "/contact",
    keywords: [
        "Vadodara Singer",
        "Best Singer in Vadodara",
        "Wedding Singer in Vadodara",
        "Best Wedding Singer in Gujarat",
        "Wedding Organiser Singer",
        "Wedding Concert Singer",
        "Affordable Singer",
        "Affordable Singer in Vadodara",
        "Affordable Music Singer Vadodara",
        "Top Singer Artist",
        "Musician Top Singer Artist",
        "International Booking Singer from India",
        "Wedding Singer Booking",
    ],
});

export default function ContactPage() {
    const breadcrumbSchema = {
        "@context": "https://schema.org",
        "@graph": [
            buildBreadcrumbSchema([
                { name: "Home", path: "/" },
                { name: "Contact & Bookings", path: "/contact" },
            ]),
            {
                "@type": "ContactPage",
                "@id": `${SITE_URL}/contact#contactpage`,
                name: "Book Himali Joshi — Best Singer & Affordable Music Singer in Vadodara",
                url: `${SITE_URL}/contact`,
                primaryImageOfPage: {
                    "@type": "ImageObject",
                    url: `${SITE_URL}/assets/splash-full.jpg`,
                    caption: "Himali Joshi — Best Singer & Affordable Music Singer in Vadodara",
                },
                about: { "@id": `${SITE_URL}/#localbusiness` },
            },
        ],
    };

    return (
        <main className="bg-black min-h-screen text-white pt-24 selection:bg-gold selection:text-black overflow-x-hidden">
            <JsonLd id="contact-breadcrumb" data={breadcrumbSchema} />

            {/* Hero Section */}
            <section className="relative py-20 px-4 md:px-6 text-center">
                {/* Animated Background */}
                <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--color-maroon)_0%,_black_70%)] -z-10 opacity-40 animate-pulse" />

                <div className="container mx-auto">
                    <div className="inline-block p-1 px-3 rounded-full border border-gold/30 bg-gold/10 text-gold text-[10px] md:text-xs uppercase tracking-[0.2em] mb-6 backdrop-blur-md">
                        Inquiries
                    </div>
                    <div className="flex flex-col md:flex-row items-center gap-6 rounded-2xl border border-gold/25 bg-[#0a0a0a]/90 p-6 text-left mb-8 max-w-3xl mx-auto">
                        <div className="relative w-28 h-28 md:w-32 md:h-32 rounded-xl overflow-hidden flex-shrink-0 border border-gold/30">
                            <Image
                                src="/assets/splash-full.jpg"
                                alt="Himali Joshi - Best Singer & Affordable Music Singer in Vadodara"
                                fill
                                sizes="128px"
                                className="object-cover"
                            />
                        </div>
                        <div>
                            <h2 className="font-serif text-xl md:text-2xl text-gold mb-2">Himali Joshi — Best Singer &amp; Affordable Music Singer in Vadodara</h2>
                            <p className="text-gray-300 text-sm leading-relaxed">
                                Book <strong>Himali Joshi&apos;s Musical Band</strong> directly in Vadodara, Gujarat for <strong>Weddings, Lagan Sangeet, Garba Nights, Corporate Events, and Live Concerts</strong> with transparent, affordable packages.
                            </p>
                        </div>
                    </div>
                    <h1 className="font-serif text-5xl md:text-7xl mb-6 bg-clip-text text-transparent bg-gradient-to-b from-white via-white to-gray-500">
                        Get in <span className="text-gold italic">Touch</span>
                    </h1>
                    <p className="text-gray-300 max-w-2xl mx-auto text-lg leading-relaxed">
                        Looking for the <strong className="text-white">best singer in Vadodara</strong> or a trusted, <strong className="text-white">affordable singer</strong> for your wedding, Garba night, or corporate event? Connect with <strong className="text-white">Vadodara singer</strong> and <strong className="text-white">musician top singer artist</strong> Himali Joshi for flexible packages, live bookings, and collaborations.
                    </p>
                </div>
            </section>

            {/* 3D Contact Cards */}
            <section className="container mx-auto px-6 mb-24 max-w-6xl relative z-10">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    <ThreeDContactCard
                        title="Management"
                        info="+91 6359012805"
                        subInfo="Mon-Sat, 10am - 7pm"
                        icon={<Phone className="text-gold w-8 h-8" />}
                    />
                    <ThreeDContactCard
                        title="Email"
                        info="inquiry.himalijoshi@gmail.com"
                        subInfo="Response within 24 hours"
                        icon={<Mail className="text-gold w-8 h-8" />}
                    />
                    <ThreeDContactCard
                        title="Location"
                        info="India | UK | USA | Dubai"
                        subInfo="Available Globally"
                        icon={<MapPin className="text-gold w-8 h-8" />}
                    />
                </div>
            </section>

            {/* Affordable Packages & Services Summary */}
            <section className="container mx-auto px-6 mb-16 max-w-6xl relative z-10">
                <div className="rounded-3xl border border-white/10 bg-[#0a0a0a] p-8 md:p-10">
                    <h2 className="font-serif text-2xl md:text-3xl text-center text-white mb-6">
                        Affordable <span className="text-gold italic">Music Singer &amp; Live Band</span> Packages in Vadodara
                    </h2>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-left">
                        <div className="rounded-2xl border border-white/10 bg-black/50 p-5">
                            <h3 className="font-serif text-lg text-gold mb-2">Weddings &amp; Lagan Sangeet</h3>
                            <p className="text-xs md:text-sm text-gray-300 leading-relaxed">
                                Book a <Link href="/wedding-singer-vadodara" className="text-gold underline">wedding singer in Vadodara</Link> &amp; <Link href="/gallery/wedding" className="text-gold underline">wedding artist singer</Link> for Haldi, Mehndi, Lagna Geet, and Reception concerts.
                            </p>
                        </div>
                        <div className="rounded-2xl border border-white/10 bg-black/50 p-5">
                            <h3 className="font-serif text-lg text-gold mb-2">Garba &amp; Navratri Nights</h3>
                            <p className="text-xs md:text-sm text-gray-300 leading-relaxed">
                                High-energy <Link href="/gallery/navratri" className="text-gold underline">Garba singer in Vadodara</Link> sets with Chotila Dakla, 3 Taali Garba, and traditional folk orchestra.
                            </p>
                        </div>
                        <div className="rounded-2xl border border-white/10 bg-black/50 p-5">
                            <h3 className="font-serif text-lg text-gold mb-2">Corporate &amp; Live Galas</h3>
                            <p className="text-xs md:text-sm text-gray-300 leading-relaxed">
                                Trusted <Link href="/gallery/concerts" className="text-gold underline">corporate event singer in Vadodara</Link> for annual galas, dealer meets, and Bollywood/Sufi live concerts.
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Booking Form Section */}
            <BookingForm />

            {/* AEO Booking FAQs */}
            <FaqSection
                id="booking-faq-schema"
                headingPrefix="Booking"
                headingAccent="FAQs"
                items={BOOKING_FAQS}
            />

            <Footer />
        </main>
    );
}
