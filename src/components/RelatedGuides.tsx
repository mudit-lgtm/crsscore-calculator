const LABELS: Record<string, string> = {
  "/canada-express-entry-eligibility": "Express Entry Eligibility Guide",
  "/crs-score-for-canada-pr": "CRS Score Needed for Canada PR",
  "/fsw-crs-calculator": "Federal Skilled Worker (FSW) CRS Calculator",
  "/what-is-crs-score": "What Is a CRS Score?",
  "/blog": "CRS Score Blog: Guides and Analysis",
  "/blog/crs-draw-predictions": "CRS Draw Predictions: What to Expect Next",
  "/blog/crs-score-with-spouse": "CRS Score With a Spouse or Partner",
  "/fst-crs-calculator": "Federal Skilled Trades (FST) CRS Calculator",
  "/stem-crs-calculator": "STEM Workers CRS Calculator",
  "/": "CRS Calculator (home)",
  "/cec-crs-calculator": "CEC CRS Calculator",
  "/crs-cutoff-scores": "CRS Cutoff Scores History",
  "/express-entry-crs-calculator": "Express Entry CRS Calculator",
  "/saskatchewan-crs-calculator": "Saskatchewan CRS Calculator",
  "/alberta-crs-calculator": "Alberta CRS Calculator",
  "/ontario-crs-calculator": "Ontario CRS Calculator",
  "/manitoba-crs-calculator": "Manitoba CRS Calculator",
  "/bc-crs-calculator": "BC CRS Calculator",
  "/pnp-crs-calculator": "PNP CRS Calculator (+600 points)",
  "/how-crs-is-calculated": "How the CRS Score Is Calculated",
  "/ielts-crs-calculator": "IELTS to CRS Score Calculator",
  "/blog/crs-score-education": "CRS Points for Education",
  "/blog/improve-crs-score-tips": "How to Improve Your CRS Score",
  "/blog/minimum-crs-score": "Minimum CRS Score for Canada PR",
  "/blog/crs-score-by-age": "CRS Points by Age",
  "/blog/express-entry-cutoff-history": "Express Entry Cutoff History",
  "/express-entry-reforms-2026": "Express Entry Changes November 2026",
  "/how-to-improve-crs-score": "How to Improve Your CRS Score (guide)",
  "/clb-calculator": "CLB Calculator (IELTS, CELPIP, TEF, TCF)",
  "/express-entry-language-tests": "IELTS vs CELPIP vs PTE vs TEF vs TCF",
  "/express-entry-proof-of-funds": "Express Entry Proof of Funds",
  "/canada-pr-fees-calculator": "Canada PR Fees Calculator",
  "/express-entry-documents-checklist": "Express Entry Documents Checklist",
  "/canadian-citizenship-physical-presence-calculator": "Citizenship Physical Presence Calculator",
};

/** Bidirectional related-page pairs. Each pair is wired both ways at build time. */
const PAIRS: [string, string][] = [
  ["/cec-crs-calculator", "/crs-cutoff-scores"],
  ["/saskatchewan-crs-calculator", "/express-entry-crs-calculator"],
  ["/alberta-crs-calculator", "/express-entry-crs-calculator"],
  ["/ontario-crs-calculator", "/express-entry-crs-calculator"],
  ["/manitoba-crs-calculator", "/express-entry-crs-calculator"],
  ["/bc-crs-calculator", "/express-entry-crs-calculator"],
  ["/how-crs-is-calculated", "/"],
  ["/ielts-crs-calculator", "/blog/crs-score-education"],

  // Provincial calculators -> cutoff data + score-improvement guide
  ["/saskatchewan-crs-calculator", "/crs-cutoff-scores"],
  ["/alberta-crs-calculator", "/crs-cutoff-scores"],
  ["/ontario-crs-calculator", "/crs-cutoff-scores"],
  ["/manitoba-crs-calculator", "/crs-cutoff-scores"],
  ["/bc-crs-calculator", "/crs-cutoff-scores"],
  ["/saskatchewan-crs-calculator", "/blog/improve-crs-score-tips"],
  ["/alberta-crs-calculator", "/blog/improve-crs-score-tips"],
  ["/ontario-crs-calculator", "/blog/improve-crs-score-tips"],
  ["/manitoba-crs-calculator", "/blog/improve-crs-score-tips"],
  ["/bc-crs-calculator", "/blog/improve-crs-score-tips"],

  // Blog posts -> tool pages
  ["/blog/improve-crs-score-tips", "/"],
  ["/blog/improve-crs-score-tips", "/ielts-crs-calculator"],
  ["/blog/minimum-crs-score", "/"],
  ["/blog/minimum-crs-score", "/crs-cutoff-scores"],
  ["/blog/crs-score-by-age", "/express-entry-crs-calculator"],
  ["/blog/crs-score-by-age", "/"],
  ["/blog/express-entry-cutoff-history", "/crs-cutoff-scores"],
  ["/blog/express-entry-cutoff-history", "/pnp-crs-calculator"],
  ["/blog/crs-score-education", "/"],
  ["/express-entry-reforms-2026", "/"],
  ["/express-entry-reforms-2026", "/how-crs-is-calculated"],
  ["/express-entry-reforms-2026", "/crs-cutoff-scores"],
  ["/express-entry-reforms-2026", "/how-to-improve-crs-score"],

  // New tools and guides
  ["/clb-calculator", "/how-crs-is-calculated"],
  ["/clb-calculator", "/what-is-crs-score"],
  ["/clb-calculator", "/stem-crs-calculator"],
  ["/express-entry-language-tests", "/how-crs-is-calculated"],
  ["/express-entry-language-tests", "/fst-crs-calculator"],
  ["/express-entry-proof-of-funds", "/express-entry-crs-calculator"],
  ["/express-entry-proof-of-funds", "/fst-crs-calculator"],
  ["/canada-pr-fees-calculator", "/how-crs-is-calculated"],
  ["/canada-pr-fees-calculator", "/what-is-crs-score"],
  ["/express-entry-documents-checklist", "/express-entry-crs-calculator"],
  ["/express-entry-documents-checklist", "/crs-cutoff-scores"],
  ["/canadian-citizenship-physical-presence-calculator", "/what-is-crs-score"],
  ["/canadian-citizenship-physical-presence-calculator", "/blog"],
  ["/fst-crs-calculator", "/blog/crs-draw-predictions"],
  ["/stem-crs-calculator", "/blog/crs-draw-predictions"],
  ["/blog/crs-score-with-spouse", "/fsw-crs-calculator"],
  ["/blog/crs-score-with-spouse", "/cec-crs-calculator"],
  ["/blog/crs-draw-predictions", "/crs-cutoff-scores"],
  ["/fst-crs-calculator", "/clb-calculator"],
  ["/stem-crs-calculator", "/clb-calculator"],
  ["/clb-calculator", "/ielts-crs-calculator"],
  ["/clb-calculator", "/"],
  ["/clb-calculator", "/express-entry-language-tests"],
  ["/express-entry-language-tests", "/how-to-improve-crs-score"],
  ["/express-entry-language-tests", "/crs-cutoff-scores"],
  ["/express-entry-proof-of-funds", "/express-entry-documents-checklist"],
  ["/express-entry-proof-of-funds", "/canada-pr-fees-calculator"],
  ["/express-entry-proof-of-funds", "/fsw-crs-calculator"],
  ["/canada-pr-fees-calculator", "/express-entry-documents-checklist"],
  ["/canada-pr-fees-calculator", "/express-entry-crs-calculator"],
  ["/express-entry-documents-checklist", "/canada-express-entry-eligibility"],
  ["/canadian-citizenship-physical-presence-calculator", "/canada-express-entry-eligibility"],
  ["/canadian-citizenship-physical-presence-calculator", "/clb-calculator"],
  ["/canadian-citizenship-physical-presence-calculator", "/crs-score-for-canada-pr"],
];


const MAP: Record<string, string[]> = (() => {
  const m: Record<string, string[]> = {};
  for (const [a, b] of PAIRS) {
    (m[a] ||= []).push(b);
    (m[b] ||= []).push(a);
  }
  return m;
})();

export default function RelatedGuides({ path }: { path: string }) {
  const links = MAP[path] ?? [];
  if (links.length === 0) return null;

  return (
    <section
      aria-labelledby="related-guides-heading"
      style={{ maxWidth: 1140, margin: "0 auto", padding: "24px 16px 40px" }}
    >
      <div
        style={{
          background: "#fff",
          border: "1px solid #dee2e6",
          borderRadius: 12,
          padding: "20px 22px",
        }}
      >
        <h2
          id="related-guides-heading"
          style={{ fontSize: "1.15rem", marginBottom: 12, color: "#1a1a1a" }}
        >
          Related guides &amp; calculators
        </h2>
        <ul style={{ margin: 0, paddingLeft: "1.2em", lineHeight: 1.9 }}>
          {links.map((href) => (
            <li key={href}>
              <a href={href} style={{ color: "#CC0000", fontWeight: 500 }}>
                {LABELS[href] ?? href}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
