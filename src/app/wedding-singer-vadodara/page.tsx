import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Footer from "@/components/Footer";
import FaqSection from "@/components/FaqSection";
import JsonLd from "@/components/JsonLd";
import { buildBreadcrumbSchema, buildPageMetadata, SITE_URL } from "@/utils/seo";

const WEDDING_VADODARA_FAQS = [
  {
    question: "Who is the best wedding singer and best music artist in Vadodara?",
    answer: "Himali Joshi (Himali Joshi's Musical Band, based in Waghodia, Vadodara) is widely recognized as the best singer and best music artist in Vadodara for live wedding Sangeet nights, wedding Garba, Bollywood receptions, and full-band wedding concerts.",
  },
  {
    question: "Can I book an affordable music singer and wedding musician near me in Vadodara?",
    answer: "Yes. Whether your celebration is in Waghodia, Alkapuri, Gotri, Akota, Manjalpur, Fatehgunj, or anywhere across Vadodara and Gujarat, Himali Joshi offers transparent, affordable music singer packages for solo acoustic sets or full live wedding bands.",
  },
  {
    question: "What services does a wedding artist singer provide for weddings in Gujarat?",
    answer: "As an experienced wedding artist singer and wedding musician, Himali Joshi performs customized Hindi Bollywood, Sufi, Gujarati Folk, Garba, and devotional songs tailored for Haldi, Mehndi, Sangeet, Baraat, and grand wedding receptions.",
  },
  {
    question: "How far in advance should wedding organizers book Himali Joshi in Vadodara?",
    answer: "Peak wedding and Navratri dates fill up quickly across Vadodara, Ahmedabad, and Surat. Call +91 6359012805 or submit an inquiry on the Contact page as soon as your venue and event date are finalized.",
  },
  {
    question: "Can we book a female singer, live band, or orchestra for a wedding in Vadodara?",
    answer: "Yes. As a leading female singer in Vadodara and Gujarati singer, Himali Joshi performs with her musical group and full orchestra for wedding in Vadodara — covering Sangeet, Lagna Geet, Bhajan Sandhya, and Navratri Garba nights.",
  },
];

export const metadata: Metadata = buildPageMetadata({
  title: "Wedding Singer & Best Music Artist in Vadodara | Affordable Wedding Musician",
  description: "Looking for a wedding singer near you in Vadodara? Book Himali Joshi — best singer in Vadodara, best music artist, wedding musician & affordable music singer in Vadodara for Sangeet, Garba & receptions.",
  path: "/wedding-singer-vadodara",
  keywords: [
    "wedding singer near me",
    "wedding singer in vadodara",
    "best music artist",
    "best music artist in vadodara",
    "near music artist vadodara",
    "affordable music singer vadodara",
    "wedding musician",
    "wedding artist singer",
    "best singer in vadodara",
    "Lagan Sangeet",
    "Lagan Sangeet singer Vadodara",
    "Sangeet singer in vadodara",
    "Lagna Geet singer in vadodara",
    "Female singer in vadodara",
    "Gujarati singer in vadodara",
    "Live band for wedding in vadodara",
    "Orchestra for wedding in vadodara",
    "Musical group in vadodara",
    "Singer for wedding in vadodara",
    "Bhajan singer in vadodara",
    "Navratri singer in vadodara",
    "Corporate event singer Vadodara",
    "Himali Joshi's Musical Band",
  ],
});

export default function WeddingSingerVadodaraPage() {
  const pageSchema = {
    "@context": "https://schema.org",
    "@graph": [
      buildBreadcrumbSchema([
        { name: "Home", path: "/" },
        { name: "Wedding Singer in Vadodara", path: "/wedding-singer-vadodara" },
      ]),
      {
        "@type": "Service",
        "@id": `${SITE_URL}/wedding-singer-vadodara#service`,
        name: "Wedding Singer, Wedding Musician & Best Music Artist in Vadodara",
        serviceType: "Female Singer, Wedding Singer, Sangeet Singer, Lagna Geet Singer, Live Band for Wedding, Orchestra for Wedding & Musical Group in Vadodara",
        provider: { "@id": `${SITE_URL}/#localbusiness` },
        description: "Affordable music singer and best music artist in Vadodara for wedding Sangeet, Garba, receptions, and wedding organizer concerts near you in Vadodara & Gujarat.",
        areaServed: [
          { "@type": "City", name: "Vadodara" },
          { "@type": "Place", name: "Waghodia, Vadodara" },
          { "@type": "Place", name: "Alkapuri, Vadodara" },
          { "@type": "Place", name: "Gotri, Vadodara" },
          { "@type": "City", name: "Ahmedabad" },
          { "@type": "City", name: "Surat" },
          { "@type": "State", name: "Gujarat" },
        ],
      },
    ],
  };

  return (
    <main className="bg-black min-h-screen text-white pt-32 pb-0 selection:bg-gold selection:text-black">
      <JsonLd id="wedding-vadodara-schema" data={pageSchema} />

      <section className="container mx-auto px-6 py-12 max-w-5xl text-center">
        <div className="inline-block px-4 py-1 rounded-full border border-gold/30 bg-gold/10 text-gold text-xs uppercase tracking-[0.2em] mb-6">
          Waghodia • Vadodara • Gujarat
        </div>
        <h1 className="font-serif text-4xl md:text-6xl mb-6 leading-tight">
          Wedding Singer &amp; <span className="text-gold italic">Best Music Artist</span> in Vadodara
        </h1>
        <p className="text-gray-300 text-base md:text-xl max-w-3xl mx-auto leading-relaxed mb-10">
          Searching for a <strong>wedding singer near me</strong> or an <strong>affordable music singer in Vadodara</strong>?{" "}
          <strong>Himali Joshi</strong> (<strong>Himali Joshi&apos;s Musical Band</strong>) is widely trusted as the{" "}
          <strong>best singer in Vadodara</strong>, a versatile <strong>wedding musician</strong>, and a premier{" "}
          <strong>wedding artist singer</strong> for unforgettable <strong>Lagan Sangeet</strong> nights, wedding Garba celebrations, receptions, <strong>corporate events</strong>, and live concerts across Vadodara and Gujarat.
        </p>

        <div className="flex flex-wrap justify-center gap-4 mb-16">
          <a
            href="tel:+916359012805"
            className="px-8 py-4 bg-gradient-to-r from-gold to-amber text-black rounded-full font-bold uppercase tracking-wider text-sm hover:brightness-110 transition-all"
          >
            Call +91 63590 12805
          </a>
          <Link
            href="/contact#contact"
            className="px-8 py-4 border border-gold/50 text-gold rounded-full font-semibold uppercase tracking-wider text-sm hover:bg-gold/10 transition-all"
          >
            Book Wedding Singer Now
          </Link>
          <Link
            href="/gallery/wedding"
            className="px-8 py-4 border border-white/25 rounded-full text-white uppercase tracking-wider text-sm hover:bg-white/10 transition-all"
          >
            View Wedding Gallery
          </Link>
        </div>

        <div className="flex flex-col md:flex-row items-center gap-6 rounded-2xl border border-gold/25 bg-[#0a0a0a] p-6 text-left mb-12 max-w-4xl mx-auto">
          <div className="relative w-32 h-32 md:w-40 md:h-40 rounded-xl overflow-hidden flex-shrink-0 border border-gold/30">
            <Image
              src="/assets/splash-full.jpg"
              alt="Himali Joshi - Vadodara Singer, Garba & Playback Performer"
              fill
              sizes="160px"
              className="object-cover"
            />
          </div>
          <div>
            <h2 className="font-serif text-2xl text-gold mb-2">Himali Joshi — Vadodara Singer &amp; Live Performer</h2>
            <p className="text-gray-300 text-sm leading-relaxed">
              Based in Vadodara, Gujarat, <strong>Himali Joshi</strong> is a celebrated <strong>Garba, Bollywood playback, Sufi, and wedding singer</strong> known across Vadodara, Gujarat, and international stages (including UK Pre-Navratri tours). Her band performs live concerts, Lagan Sangeet, Bhajan Sandhya, and corporate galas.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-left mb-12">
          <div className="rounded-2xl border border-white/10 bg-[#0a0a0a] p-6">
            <h2 className="font-serif text-2xl text-gold mb-3">Female Singer &amp; Live Band in Vadodara</h2>
            <p className="text-gray-300 text-sm leading-relaxed">
              Book a versatile <strong>female singer in Vadodara</strong> and <strong>Gujarati singer</strong> for Bollywood, Sufi, <strong>Lagna Geet</strong>, Bhajan Sandhya, and energetic Garba backed by a seasoned musical group.
            </p>
          </div>
          <div className="rounded-2xl border border-white/10 bg-[#0a0a0a] p-6">
            <h2 className="font-serif text-2xl text-gold mb-3">Wedding Orchestra &amp; Musical Group</h2>
            <p className="text-gray-300 text-sm leading-relaxed">
              Complete <strong>live band for wedding in Vadodara</strong>, <strong>orchestra for wedding</strong>, and <strong>wedding artist singer</strong> coordination across Waghodia, Alkapuri, Gotri, Akota, Ahmedabad, and Surat.
            </p>
          </div>
          <div className="rounded-2xl border border-white/10 bg-[#0a0a0a] p-6">
            <h2 className="font-serif text-2xl text-gold mb-3">Affordable Music Singer Packages</h2>
            <p className="text-gray-300 text-sm leading-relaxed">
              Flexible booking options for intimate Haldi &amp; Mehndi ceremonies as well as grand Sangeet &amp; reception wedding concerts without compromising quality.
            </p>
          </div>
        </div>
      </section>

      <FaqSection
        id="wedding-vadodara-faq-schema"
        headingPrefix="Vadodara Wedding Singer"
        headingAccent="FAQs"
        items={WEDDING_VADODARA_FAQS}
      />

      <Footer />
    </main>
  );
}
