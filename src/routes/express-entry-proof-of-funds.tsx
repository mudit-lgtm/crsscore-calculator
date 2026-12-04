import { createFileRoute } from "@tanstack/react-router";
import StaticPage from "@/components/StaticPage";
import RelatedGuides from "@/components/RelatedGuides";
import pageHtml from "@/content/express_entry_proof_of_funds.html?raw";
import pageJs from "@/content/express_entry_proof_of_funds.pagejs.txt?raw";
import { LAST_UPDATED_ISO } from "@/config/lastUpdated";

const URL = "https://crscalculator.site/express-entry-proof-of-funds";
const TITLE = "Express Entry Proof of Funds 2026: Amounts & Calculator | CRS Score Calculator";
const DESC = "How much money you need for Express Entry by family size, who is exempt, what bank letters must show, plus a free proof of funds calculator.";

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
    { "@type": "ListItem", position: 2, name: "Proof of Funds", item: URL },
  ],
};
const faq = {"@context": "https://schema.org", "@type": "FAQPage", "mainEntity": [{"@type": "Question", "name": "How much money do I need for Express Entry?", "acceptedAnswer": {"@type": "Answer", "text": "For one person IRCC lists $15,263, for two $19,001, for three $23,360 and for four $28,362, with additional amounts for larger families. These figures were last updated on IRCC’s page on 7 July 2025."}}, {"@type": "Question", "name": "Do Canadian Experience Class applicants need proof of funds?", "acceptedAnswer": {"@type": "Answer", "text": "No. CEC applicants are exempt, as are candidates who are authorized to work in Canada and hold a valid job offer. You still upload a letter explaining which exemption you rely on."}}, {"@type": "Question", "name": "Can I use a loan or my house to show funds?", "acceptedAnswer": {"@type": "Answer", "text": "No. Borrowed money and home equity do not count. The funds must be your own and available to you."}}, {"@type": "Question", "name": "Do I count my spouse if they are not coming to Canada?", "acceptedAnswer": {"@type": "Answer", "text": "Yes. Your family size includes your spouse or common-law partner and all dependent children whether or not they are accompanying you."}}, {"@type": "Question", "name": "Do the amounts change every year?", "acceptedAnswer": {"@type": "Answer", "text": "IRCC says it updates the amounts annually using 50% of the low-income cut-off. Always confirm the current table on canada.ca before you submit."}}]};

export const Route = createFileRoute("/express-entry-proof-of-funds")({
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
      <RelatedGuides path="/express-entry-proof-of-funds" />
    </>
  );
}
