import { createFileRoute } from "@tanstack/react-router";
import StaticPage from "@/components/StaticPage";
import RelatedGuides from "@/components/RelatedGuides";
import pageHtml from "@/content/canada_pr_fees_calculator.html?raw";
import pageJs from "@/content/canada_pr_fees_calculator.pagejs.txt?raw";
import { LAST_UPDATED_ISO } from "@/config/lastUpdated";

const URL = "https://crscalculator.site/canada-pr-fees-calculator";
const TITLE = "Canada PR Fees Calculator 2026: Express Entry Costs | CRS Score Calculator";
const DESC = "Estimate Express Entry PR government fees for 2026: processing, right of permanent residence fee, children and biometrics, with a free calculator.";

const article = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline: TITLE,
  description: DESC,
  url: URL,
  mainEntityOfPage: URL,
  dateModified: LAST_UPDATED_ISO,
  author: { "@type": "Organization", name: "CRS Score Calculator editorial team", url: "https://crscalculator.site/editorial-policy" },
  publisher: { "@type": "Organization", name: "CRS Score Calculator", url: "https://crscalculator.site/" },
};
const breadcrumb = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: "https://crscalculator.site/" },
    { "@type": "ListItem", position: 2, name: "PR Fees Calculator", item: URL },
  ],
};
const faq = {"@context": "https://schema.org", "@type": "FAQPage", "mainEntity": [{"@type": "Question", "name": "How much does Canada PR cost through Express Entry?", "acceptedAnswer": {"@type": "Answer", "text": "As of IRCC’s current fee list, an adult pays a $990 processing fee plus a $600 right of permanent residence fee ($1,590), and each dependent child costs $270. Biometrics add $85 per person up to $170 per family."}}, {"@type": "Question", "name": "Do children pay the right of permanent residence fee?", "acceptedAnswer": {"@type": "Answer", "text": "No. The right of permanent residence fee applies to the principal applicant and an accompanying spouse or partner, not to dependent children."}}, {"@type": "Question", "name": "When was the right of permanent residence fee last raised?", "acceptedAnswer": {"@type": "Answer", "text": "IRCC raised it from $575 to $600 for applications from 30 April 2026."}}, {"@type": "Question", "name": "Is the ITA free?", "acceptedAnswer": {"@type": "Answer", "text": "Yes. There is no fee to create an Express Entry profile or to receive an invitation. Fees are charged when you submit your permanent residence application."}}, {"@type": "Question", "name": "Where do I pay?", "acceptedAnswer": {"@type": "Answer", "text": "Only through IRCC’s official online payment system. IRCC does not ask for fees by phone, email or social media."}}]};

export const Route = createFileRoute("/canada-pr-fees-calculator")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESC },
      { name: "robots", content: "index, follow" },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESC },
      { property: "og:url", content: URL },
      { property: "og:type", content: "article" },
      { name: "twitter:card", content: "summary" },
    ],
    links: [{ rel: "canonical", href: URL }],
    scripts: [
      { type: "application/ld+json", children: JSON.stringify(article) },
      { type: "application/ld+json", children: JSON.stringify(breadcrumb) },
      { type: "application/ld+json", children: JSON.stringify(faq) },
    ],
  }),
  component: Page,
});

function Page() {
  return (
    <>
      <StaticPage html={pageHtml} js={pageJs} />
      <RelatedGuides path="/canada-pr-fees-calculator" />
    </>
  );
}
