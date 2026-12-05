import Script from "next/script";

type JsonLdProps = {
  id: string;
  data: Record<string, unknown>;
};

/** Render a JSON-LD structured data script block for search and answer engines. */
export default function JsonLd({ id, data }: JsonLdProps) {
  return (
    <Script
      id={id}
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}
