import { JsonLd } from "@/components/JsonLd";
import { faqJsonLd } from "@/lib/seo";
import GuideSection from "./GuideSection";

type FaqItem = { question: string; answer: string };

type Props = { locale: string; title: string; items: FaqItem[] };

/** The guide's FAQ block; the same questions go into FAQPage JSON-LD so the page text and the markup agree. */
export default function GuideFaq({ locale, title, items }: Props) {
  return (
    <GuideSection id="guide-faq" title={title}>
      <JsonLd data={faqJsonLd(locale, items)} />
      <dl className="mt-4 flex flex-col gap-4">
        {items.map((item) => (
          <div key={item.question}>
            <dt className="font-semibold text-fg">{item.question}</dt>
            <dd className="mt-1 text-sm leading-6 text-fg-muted sm:text-body sm:leading-7">
              {item.answer}
            </dd>
          </div>
        ))}
      </dl>
    </GuideSection>
  );
}
