import { JsonLd } from "@/components/JsonLd";
import LandingFaq from "@/components/landingSections/LandingFaq";
import { faqJsonLd } from "@/lib/seo";
import GuideSection from "./GuideSection";

type FaqItem = { question: string; answer: string };

type Props = { locale: string; id: string; title: string; items: FaqItem[] };

/**
 * The guide's FAQ as the landing page's accordion (closed answers stay in the HTML for search engines), plus FAQPage
 * JSON-LD with the same questions so the page text and the markup agree.
 */
export default function GuideFaq({ locale, id, title, items }: Props) {
  const accordionItems = items.map((item) => ({
    key: item.question,
    label: item.question,
    children: item.answer,
  }));
  return (
    <GuideSection id={id} title={title}>
      <JsonLd data={faqJsonLd(locale, items)} />
      <div className="mt-3">
        <LandingFaq items={accordionItems} />
      </div>
    </GuideSection>
  );
}
