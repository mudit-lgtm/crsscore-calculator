import { createFileRoute } from "@tanstack/react-router";
import StaticPage from "@/components/StaticPage";
import RelatedGuides from "@/components/RelatedGuides";
import pageHtml from "@/content/canadian_citizenship_physical_presence_calculator.html?raw";
import pageJs from "@/content/canadian_citizenship_physical_presence_calculator.pagejs.txt?raw";
import { LAST_UPDATED_ISO } from "@/config/lastUpdated";

const URL = "https://crscalculator.site/canadian-citizenship-physical-presence-calculator";
const TITLE = "Canadian Citizenship Physical Presence Calculator 2026 | CRS Score Calculator";
const DESC = "Estimate whether you meet the 1,095-day physical presence rule for Canadian citizenship, with what counts, tax and language requirements.";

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
    { "@type": "ListItem", position: 2, name: "Citizenship Days Calculator", item: URL },
  ],
};
const faq = {"@context": "https://schema.org", "@type": "FAQPage", "mainEntity": [{"@type": "Question", "name": "How many days do I need for Canadian citizenship?", "acceptedAnswer": {"@type": "Answer", "text": "In general, 1,095 days of physical presence in Canada in the five years before you apply."}}, {"@type": "Question", "name": "Do days before PR count?", "acceptedAnswer": {"@type": "Answer", "text": "Some do. Days in Canada as a temporary resident or protected person before PR count as half-days, up to a maximum of 365 days of credit."}}, {"@type": "Question", "name": "Do I need to file taxes?", "acceptedAnswer": {"@type": "Answer", "text": "If you are required to file under the Income Tax Act, you must have filed for at least three of the five years in the period."}}, {"@type": "Question", "name": "Is a language test required?", "acceptedAnswer": {"@type": "Answer", "text": "Applicants aged 18 to 54 must demonstrate CLB 4 or higher in English or French."}}, {"@type": "Question", "name": "Is this calculator official?", "acceptedAnswer": {"@type": "Answer", "text": "No. It is an estimate for planning. IRCC’s own physical presence calculator and your travel records decide your actual eligibility."}}]};

export const Route = createFileRoute("/canadian-citizenship-physical-presence-calculator")({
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
      <RelatedGuides path="/canadian-citizenship-physical-presence-calculator" />
    </>
  );
}
