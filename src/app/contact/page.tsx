import type { Metadata } from "next";
import Script from "next/script";
import BookingForm from "@/components/BookingForm";
import Footer from "@/components/Footer";
import { Mail, Phone, MapPin } from "lucide-react";
import ThreeDContactCard from "@/components/ThreeDContactCard";
import { buildPageMetadata } from "@/utils/seo";

const BOOKING_FAQS = [
    {
        question: "Who is the best wedding singer in Vadodara and Gujarat for Sangeet and live wedding concerts?",
        answer: "Himali Joshi is widely recognized as a top singer artist and one of the best wedding singers in Vadodara and Gujarat. With 500+ global performances, she delivers high-energy live Bollywood, Sufi, and traditional Gujarati Garba sets for Sangeet nights, wedding receptions, and wedding concerts.",
    },
    {
        question: "Can wedding organizers and event planners book Himali Joshi with affordable singer packages?",
        answer: "Yes. Himali Joshi works closely with wedding organizers, families, and corporate planners across Vadodara, Ahmedabad, Surat, and all of Gujarat, offering transparent, affordable singer packages customized for solo acoustic sets or full live-band wedding concerts.",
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
        "Top Singer Artist",
        "Musician Top Singer Artist",
        "International Booking Singer from India",
        "Wedding Singer Booking",
    ],
});

export default function ContactPage() {
    const faqStructuredData = {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        "mainEntity": BOOKING_FAQS.map((faq) => ({
            "@type": "Question",
            "name": faq.question,
            "acceptedAnswer": {
                "@type": "Answer",
                "text": faq.answer,
            },
        })),
    };

    return (
        <main className="bg-black min-h-screen text-white pt-24 selection:bg-gold selection:text-black overflow-x-hidden">
            <Script
                id="booking-faq-schema"
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(faqStructuredData) }}
            />

            {/* Hero Section */}
            <section className="relative py-20 px-4 md:px-6 text-center">
                {/* Animated Background */}
                <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--color-maroon)_0%,_black_70%)] -z-10 opacity-40 animate-pulse" />

                <div className="container mx-auto">
                    <div className="inline-block p-1 px-3 rounded-full border border-gold/30 bg-gold/10 text-gold text-[10px] md:text-xs uppercase tracking-[0.2em] mb-6 backdrop-blur-md">
                        Inquiries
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

            {/* Booking Form Section */}
            <BookingForm />

            {/* AEO Booking FAQs */}
            <section className="container mx-auto px-6 py-16 max-w-4xl">
                <h2 className="font-serif text-3xl md:text-4xl text-center mb-10 text-white">
                    Booking <span className="text-gold italic">FAQs</span>
                </h2>
                <div className="space-y-4">
                    {BOOKING_FAQS.map((faq, idx) => (
                        <details
                            key={idx}
                            className="group rounded-2xl border border-white/10 bg-[#0a0a0a] p-6 transition-colors open:border-gold/40"
                        >
                            <summary className="cursor-pointer list-none font-serif text-lg text-white flex items-center justify-between gap-4">
                                <span>{faq.question}</span>
                                <span className="text-gold text-xl transition-transform group-open:rotate-45">+</span>
                            </summary>
                            <p className="mt-4 text-sm md:text-base text-gray-300 leading-relaxed">
                                {faq.answer}
                            </p>
                        </details>
                    ))}
                </div>
            </section>

            <Footer />
        </main>
    );
}
