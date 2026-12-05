import JsonLd from "./JsonLd";

export type FaqItem = {
  question: string;
  answer: string;
};

type FaqSectionProps = {
  id: string;
  headingAccent?: string;
  headingPrefix?: string;
  items: FaqItem[];
};

/** Render a collapsible FAQ section with matching schema.org FAQPage JSON-LD for AEO. */
export default function FaqSection({
  id,
  headingPrefix = "Frequently Asked",
  headingAccent = "Questions",
  items,
}: FaqSectionProps) {
  const schema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };

  return (
    <section className="container mx-auto px-6 py-16 max-w-4xl">
      <JsonLd id={id} data={schema} />
      <h2 className="font-serif text-3xl md:text-4xl text-center mb-10 text-white">
        {headingPrefix} <span className="text-gold italic">{headingAccent}</span>
      </h2>
      <div className="space-y-4">
        {items.map((faq, idx) => (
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
  );
}
