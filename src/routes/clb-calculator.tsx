import { createFileRoute } from "@tanstack/react-router";
import StaticPage from "@/components/StaticPage";
import RelatedGuides from "@/components/RelatedGuides";
import pageHtml from "@/content/clb_calculator.html?raw";
import pageJs from "@/content/clb_calculator.pagejs.txt?raw";
import { LAST_UPDATED_ISO } from "@/config/lastUpdated";

const URL = "https://crscalculator.site/clb-calculator";
const TITLE = "CLB Calculator 2026: Convert IELTS, CELPIP, TEF & TCF Scores | CRS Score Calculator";
const DESC = "Free CLB and NCLC calculator for Express Entry. Convert IELTS General Training, CELPIP, TEF Canada or TCF Canada scores to CLB levels and CRS language points.";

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
    { "@type": "ListItem", position: 2, name: "CLB Calculator", item: URL },
  ],
};
const faq = {"@context": "https://schema.org", "@type": "FAQPage", "mainEntity": [{"@type": "Question", "name": "What is the difference between CLB and NCLC?", "acceptedAnswer": {"@type": "Answer", "text": "CLB (Canadian Language Benchmarks) is the scale for English. NCLC (Niveaux de compétence linguistique canadiens) is the matching scale for French. Both run from 1 to 12 and IRCC treats the same number the same way."}}, {"@type": "Question", "name": "Does my lowest score decide my CLB level?", "acceptedAnswer": {"@type": "Answer", "text": "IRCC converts each ability separately and the CRS awards points per ability, so a weak writing score only affects the writing points. Eligibility minimums for FSW, CEC and FST, however, apply to every ability, so your lowest level decides whether you meet them."}}, {"@type": "Question", "name": "Is IELTS Academic accepted for Express Entry?", "acceptedAnswer": {"@type": "Answer", "text": "No. IRCC requires IELTS General Training. IELTS Academic, IELTS Indicator and IELTS One Skill Retake are not accepted for Express Entry."}}, {"@type": "Question", "name": "How long are language results valid?", "acceptedAnswer": {"@type": "Answer", "text": "Results must be less than two years old on the day you complete your Express Entry profile and again on the day you submit your permanent residence application."}}, {"@type": "Question", "name": "Can I submit both an English and a French test?", "acceptedAnswer": {"@type": "Answer", "text": "Yes. Your better language is your first official language and the other can earn second-language points and, for strong French, extra additional points."}}]};

export const Route = createFileRoute("/clb-calculator")({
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
      <RelatedGuides path="/clb-calculator" />
    </>
  );
}
