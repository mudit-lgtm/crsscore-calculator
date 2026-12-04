import { createFileRoute } from "@tanstack/react-router";
import StaticPage from "@/components/StaticPage";
import RelatedGuides from "@/components/RelatedGuides";
import pageHtml from "@/content/express_entry_documents_checklist.html?raw";
import pageJs from "@/content/express_entry_documents_checklist.pagejs.txt?raw";
import { LAST_UPDATED_ISO } from "@/config/lastUpdated";

const URL = "https://crscalculator.site/express-entry-documents-checklist";
const TITLE = "Express Entry Documents Checklist 2026: What You Need for PR | CRS Score Calculator";
const DESC = "Interactive Express Entry documents checklist for 2026: identity, language, work experience, funds, police certificates and medicals, with common mistakes.";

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
    { "@type": "ListItem", position: 2, name: "Documents Checklist", item: URL },
  ],
};
const faq = {"@context": "https://schema.org", "@type": "FAQPage", "mainEntity": [{"@type": "Question", "name": "When should I start collecting documents?", "acceptedAnswer": {"@type": "Answer", "text": "Before you are invited. You have 60 days from the ITA to submit everything, and police certificates and ECAs can take weeks."}}, {"@type": "Question", "name": "Do I need a medical exam before the ITA?", "acceptedAnswer": {"@type": "Answer", "text": "Not necessarily. You can complete the medical exam after you receive your ITA, but many applicants do it earlier to save time. Use an IRCC-approved panel physician."}}, {"@type": "Question", "name": "What should my employer reference letter include?", "acceptedAnswer": {"@type": "Answer", "text": "Your job title, main duties, hours per week, salary and benefits, start and end dates, and the signer’s name, title and contact details, on company letterhead."}}, {"@type": "Question", "name": "Does the checklist differ by program?", "acceptedAnswer": {"@type": "Answer", "text": "Yes. For example, Federal Skilled Trades applicants need proof of a job offer or certificate of qualification, and CEC applicants do not need proof of funds."}}, {"@type": "Question", "name": "Is my checklist progress saved?", "acceptedAnswer": {"@type": "Answer", "text": "No. It runs only in your browser and disappears when you leave the page."}}]};

export const Route = createFileRoute("/express-entry-documents-checklist")({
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
      <RelatedGuides path="/express-entry-documents-checklist" />
    </>
  );
}
