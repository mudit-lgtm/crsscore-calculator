import { createFileRoute } from "@tanstack/react-router";
import StaticPage from "@/components/StaticPage";
import RelatedGuides from "@/components/RelatedGuides";
import pageHtml from "@/content/express_entry_language_tests.html?raw";
import { LAST_UPDATED_ISO } from "@/config/lastUpdated";

const URL = "https://crscalculator.site/express-entry-language-tests";
const TITLE = "IELTS vs CELPIP vs PTE vs TEF vs TCF: Express Entry Language Tests 2026 | CRS Score Calculator";
const DESC = "Compare IELTS, CELPIP, PTE Core, TEF Canada and TCF Canada for Express Entry, with validity rules, how to choose and retake advice.";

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
    { "@type": "ListItem", position: 2, name: "Language Tests", item: URL },
  ],
};
const faq = {"@context": "https://schema.org", "@type": "FAQPage", "mainEntity": [{"@type": "Question", "name": "Which English test is easiest for Express Entry?", "acceptedAnswer": {"@type": "Answer", "text": "There is no single easiest test. They are scored differently and suit different people. Try a practice test of each and convert it to CLB."}}, {"@type": "Question", "name": "Is PTE Core accepted?", "acceptedAnswer": {"@type": "Answer", "text": "Yes. PTE Core is an approved English test for Express Entry, along with IELTS General Training and CELPIP-General."}}, {"@type": "Question", "name": "Can I mix scores from different tests?", "acceptedAnswer": {"@type": "Answer", "text": "No. The four abilities must come from the same sitting of one test per language."}}, {"@type": "Question", "name": "Does French help my CRS score?", "acceptedAnswer": {"@type": "Answer", "text": "Yes. A strong French result can earn additional points and also second-language points if English is your first language."}}, {"@type": "Question", "name": "How long are results valid?", "acceptedAnswer": {"@type": "Answer", "text": "Two years from the test date, both when you create your profile and when you submit your application."}}]};

export const Route = createFileRoute("/express-entry-language-tests")({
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
      <StaticPage html={pageHtml} />
      <RelatedGuides path="/express-entry-language-tests" />
    </>
  );
}
