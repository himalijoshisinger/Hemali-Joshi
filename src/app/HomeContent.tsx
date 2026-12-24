"use client";
import { useState, useEffect } from "react";
import Link from "next/link";
import { ArrowRight, Music, Calendar, Image as ImageIcon } from "lucide-react";
import dynamic from "next/dynamic";
import SplashScreen from "@/components/SplashScreen";
import Hero from "@/components/Hero";
import MusicPlatforms from "@/components/MusicPlatforms";
import SponsorsSection from "@/components/SponsorsSection";
import Footer from "@/components/Footer";
import FaqSection from "@/components/FaqSection";

const HOME_FAQS = [
    {
        question: "Who is the best singer, wedding artist singer, and music artist in Vadodara?",
        answer: "Himali Joshi (Himali Joshi's Musical Band, Waghodia, Vadodara) is widely recognized as one of the best singers, wedding artist singers, and music artists in Vadodara & Gujarat, performing live Bollywood, Sufi, Garba, Lagna Geet, and Lagan Sangeet concerts.",
    },
    {
        question: "Can we book Himali Joshi as a corporate event singer in Vadodara & Gujarat?",
        answer: "Yes. Himali Joshi performs at corporate annual galas, dealer meets, product launches, and award nights across Vadodara, Ahmedabad, Surat, and India with full live orchestra and sound equipment coordination.",
    },
    {
        question: "Does Himali Joshi perform for Lagan Sangeet, wedding Garba, and weddings near me in Vadodara?",
        answer: "Yes. Serving Waghodia, Alkapuri, Gotri, Akota, Manjalpur, and destination venues worldwide, she offers affordable music singer and wedding musician packages for Lagan Sangeet, Haldi, Mehndi, Garba, and wedding receptions.",
    },
    {
        question: "How can I check booking availability for Himali Joshi's Musical Band?",
        answer: "Call +91 6359012805 (Mon–Sat, 10am–7pm), email inquiry.himalijoshi@gmail.com, or submit your event details on the Contact page for a quote within 24 hours.",
    },
];

const CinematicVideoCarousel = dynamic(() => import("@/components/CinematicVideoCarousel"), { ssr: false });
const ConcertMap = dynamic(() => import("@/components/ConcertMap"), { ssr: false });
const YoutubeCinematicGallery = dynamic(() => import("@/components/YoutubeCinematicGallery"), { ssr: false });

// Module-level variable to track splash state across navigation but reset on reload
let splashHasShown = false;

export default function HomeContent() {
    const [showSplash, setShowSplash] = useState(!splashHasShown);

    const handleSplashFinish = () => {
        setShowSplash(false);
        splashHasShown = true;
    };

    useEffect(() => {
        // Check flag on mount
        if (typeof window !== "undefined" && (window as any).__showSplashOnHome) {
            (window as any).__showSplashOnHome = false;
            setShowSplash(true);
        }

        // Listen for the trigger-splash event
        const handleTriggerSplash = () => {
            if (typeof window !== "undefined") {
                (window as any).__showSplashOnHome = false;
            }
            setShowSplash(true);
        };

        window.addEventListener("trigger-splash", handleTriggerSplash);
        return () => {
            window.removeEventListener("trigger-splash", handleTriggerSplash);
        };
    }, []);

    return (
        <main className="relative min-h-screen bg-transparent text-white selection:bg-gold selection:text-black">
            {/* Splash Screen */}
            {showSplash && <SplashScreen onFinish={handleSplashFinish} />}

            {/* Main Website Content */}
            <div className="min-h-screen">
                <Hero />

                {/* Intro / About Teaser */}
                <section className="py-12 md:py-24 px-4 md:px-6 container mx-auto text-center">
                    <h1 className="font-serif text-[clamp(2rem,5vw,3.5rem)] mb-6 md:mb-8 leading-tight">Best Singer &amp; <span className="text-gold">Best Music Artist</span> in Vadodara</h1>
                    <p className="text-base md:text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed mb-6 px-2 md:px-4">
                        Himali Joshi (<strong>Himali Joshi&apos;s Musical Band</strong>) is an acclaimed <strong>Vadodara singer</strong>, <strong>Garba singer in Vadodara</strong>, <strong>wedding musician</strong>, and <strong>best music artist in Vadodara</strong>, Gujarat, India.
                        Searching for a <strong>wedding singer near me</strong> or an <strong>affordable music singer in Vadodara</strong>? Celebrated as the <strong>best singer in Vadodara</strong> and a trusted <strong>wedding artist singer</strong>, she performs near you in Waghodia, Vadodara, and worldwide for <strong>weddings, Sangeet, Lagna Geet, corporate events, live concerts, and traditional Garba</strong>.
                        Having contributed to album recordings associated with <strong>Yash Raj Audio</strong>, Himali continues to create unforgettable musical experiences for audiences across India and beyond
                    </p>
                    <p className="text-sm md:text-base text-gray-400 max-w-3xl mx-auto leading-relaxed mb-8 md:mb-10 px-2 md:px-4">
                        Whether you are hosting an intimate Lagan Sangeet in Alkapuri, Gotri, Akota, or Manjalpur, a grand Navratri Garba night in Gujarat, or a corporate gala in Ahmedabad, Surat, Mumbai, or the UK, Himali Joshi&apos;s live musical band delivers custom Bollywood, Sufi, Gujarati folk, Bhajan Sandhya, and Dandiya Raas sets with full orchestra and sound coordination.
                    </p>
                    <div className="flex flex-wrap items-center justify-center gap-6">
                        <Link href="/about" className="inline-flex items-center gap-2 text-gold border-b border-gold pb-1 hover:text-white hover:border-white transition-all uppercase tracking-widest text-sm font-bold">
                            Read Full Biography <ArrowRight size={16} />
                        </Link>
                        <Link href="/wedding-singer-vadodara" className="inline-flex items-center gap-2 text-white/80 border-b border-white/30 pb-1 hover:text-gold hover:border-gold transition-all uppercase tracking-widest text-xs font-semibold">
                            Wedding Singer &amp; Musician in Vadodara <ArrowRight size={14} />
                        </Link>
                        <Link href="/gallery/navratri" className="inline-flex items-center gap-2 text-white/80 border-b border-white/30 pb-1 hover:text-gold hover:border-gold transition-all uppercase tracking-widest text-xs font-semibold">
                            Garba Singer in Vadodara <ArrowRight size={14} />
                        </Link>
                    </div>
                </section>

                <YoutubeCinematicGallery />
                <CinematicVideoCarousel />
                <SponsorsSection />
                <MusicPlatforms />
                <ConcertMap />

                {/* Feature Grid */}
                <section className="grid grid-cols-1 md:grid-cols-3 min-h-[250px] md:min-h-[500px]">
                    <Link href="/music" className="relative group overflow-hidden border-r border-white/10">
                        <div className="absolute inset-0 bg-maroon/20 group-hover:bg-maroon/40 transition-colors" />
                        <div className="absolute inset-0 flex flex-col items-center justify-center p-6 text-center z-10">
                            <Music className="w-12 h-12 text-gold mb-4 group-hover:scale-110 transition-transform" />
                            <h3 className="font-serif text-3xl mb-2">Music Discography</h3>
                            <p className="text-white font-medium">Listen to the Best of Himali Joshi</p>
                        </div>
                    </Link>
                    <Link href="/tours" className="relative group overflow-hidden border-r border-white/10">
                        <div className="absolute inset-0 bg-amber/10 group-hover:bg-amber/30 transition-colors" />
                        <div className="absolute inset-0 flex flex-col items-center justify-center p-6 text-center z-10">
                            <Calendar className="w-12 h-12 text-gold mb-4 group-hover:scale-110 transition-transform" />
                            <h3 className="font-serif text-3xl mb-2">Live Tours</h3>
                            <p className="text-white font-medium">Book for Events, Weddings & Tours</p>
                        </div>
                    </Link>
                    <Link href="/gallery" className="relative group overflow-hidden">
                        <div className="absolute inset-0 bg-gold/5 group-hover:bg-gold/20 transition-colors" />
                        <div className="absolute inset-0 flex flex-col items-center justify-center p-6 text-center z-10">
                            <ImageIcon className="w-12 h-12 text-gold mb-4 group-hover:scale-110 transition-transform" />
                            <h3 className="font-serif text-3xl mb-2">Visual Gallery</h3>
                            <p className="text-white font-medium">Live Stages & Professional Shoots</p>
                        </div>
                    </Link>
                </section>

                <FaqSection
                    id="home-faq-schema"
                    headingPrefix="Frequently Asked"
                    headingAccent="Questions"
                    items={HOME_FAQS}
                />

                <Footer />
            </div>
        </main>
    );
}
