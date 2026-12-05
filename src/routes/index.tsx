import { applyTokens } from "@/lib/draws";
import { createFileRoute } from "@tanstack/react-router";
import StaticPage from "@/components/StaticPage";
import pageHtml from "@/content/home.html?raw";
import pageJs from "@/content/home.pagejs.txt?raw";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      {
            "title": "CRS Calculator 2026 — Free CRS Score Calculator for Canada"
      },
      {
            "name": "description",
            "content": "Free CRS calculator for Canada Express Entry 2026. Get your CRS score with a full IRCC points breakdown in 60 seconds — no signup needed."
      },
      {
            "name": "keywords",
            "content": "crs calculator,crs score calculator,calculate crs score,crs points calculator,canada express entry crs calculator,crs calculator canada,instant crs calculator,crs calculator 2026,free crs score calculator,calculate crs score for canada"
      },
      {
            "name": "robots",
            "content": "index,follow,max-snippet:-1,max-image-preview:large"
      },
      {
            "name": "geo.region",
            "content": "CA"
      },
      {
            "name": "geo.placename",
            "content": "Canada"
      },
      {
            "property": "og:type",
            "content": "website"
      },
      {
            "property": "og:title",
            "content": "CRS Calculator 2026 — Free CRS Score Calculator for Canada"
      },
      {
            "property": "og:description",
            "content": "Free CRS calculator for Canada Express Entry 2026. Get your CRS score with a full IRCC points breakdown in 60 seconds — no signup needed."
      },
      {
            "property": "og:url",
            "content": "https://crscalculator.site/"
      },
      {
            "property": "og:site_name",
            "content": "CRS Score Calculator"
      },
      {
            "name": "twitter:card",
            "content": "summary_large_image"
      },
      {
            "name": "twitter:title",
            "content": "CRS Calculator 2026 — Free CRS Score Calculator for Canada"
      },
      {
            "name": "twitter:description",
            "content": "Free CRS calculator for Canada Express Entry 2026. Get your CRS score with a full IRCC points breakdown in 60 seconds — no signup needed."
      }
],
    links: [
      {
            "rel": "canonical",
            "href": "https://crscalculator.site/"
      },
      {
            "rel": "preconnect",
            "href": "https://fonts.googleapis.com"
      },
      {
            "rel": "preconnect",
            "href": "https://fonts.gstatic.com",
            "crossOrigin": "anonymous"
      },
      {
            "rel": "stylesheet",
            "href": "https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Poppins:wght@700;800&display=swap"
      }
],
    scripts: [
      { type: "application/ld+json", children: "{\n \"@context\": \"https://schema.org\",\n \"@type\": \"WebApplication\",\n \"name\": \"CRS Score Calculator 2026\",\n \"url\": \"https://crscalculator.site/\",\n \"description\": \"Free Canada Express Entry CRS Score Calculator 2026. Calculate your Comprehensive Ranking System points instantly.\",\n \"applicationCategory\": \"UtilityApplication\",\n \"operatingSystem\": \"All\",\n \"browserRequirements\": \"Requires JavaScript\",\n \"offers\": {\n  \"@type\": \"Offer\",\n  \"price\": \"0\",\n  \"priceCurrency\": \"CAD\"\n },\n \"publisher\": {\n  \"@type\": \"Organization\",\n  \"name\": \"CRS Score Calculator\",\n  \"url\": \"https://crscalculator.site/\"\n }\n}" },
      { type: "application/ld+json", children: applyTokens("{\n \"@context\": \"https://schema.org\",\n \"@type\": \"FAQPage\",\n \"mainEntity\": [\n  {\n   \"@type\": \"Question\",\n   \"name\": \"Is this CRS calculator accurate?\",\n   \"acceptedAnswer\": {\n    \"@type\": \"Answer\",\n    \"text\": \"The calculator follows IRCC's published CRS criteria, including the changes effective 3 November 2026. Your official score is the one shown in your Express Entry profile.\"\n   }\n  },\n  {\n   \"@type\": \"Question\",\n   \"name\": \"What does CRS stand for?\",\n   \"acceptedAnswer\": {\n    \"@type\": \"Answer\",\n    \"text\": \"CRS stands for the Comprehensive Ranking System — the points system IRCC uses to rank Express Entry candidates out of 1,200. People search for this tool in many ways, including CRS caculator, CS score calculator or CRS score caluculator; they all mean the same thing: a Comprehensive Ranking System points calculator for Canadian permanent residence. Learn more in what is a CRS score.\"\n   }\n  },\n  {\n   \"@type\": \"Question\",\n   \"name\": \"What is a good CRS score for Canada Express Entry in 2026?\",\n   \"acceptedAnswer\": {\n    \"@type\": \"Answer\",\n    \"text\": \"A CRS score of 470 or above is competitive for all-program Express Entry draws. In recent draws, CEC cutoffs ranged from {{RANGE_CEC}} and French-language cutoffs from {{RANGE_FRENCH}}. PNP-specific draws and French-language draws have lower cutoffs — sometimes under 400. Use our CRS cutoff scores history to track trends.\"\n   }\n  },\n  {\n   \"@type\": \"Question\",\n   \"name\": \"How is the CRS score calculated?\",\n   \"acceptedAnswer\": {\n    \"@type\": \"Answer\",\n    \"text\": \"CRS score is calculated across four sections: (A) Core human capital — age, education, language, Canadian work experience; (B) Spouse/partner factors; (C) Skill transferability — foreign work exp + language combinations; (D) Additional points including provincial nomination (+600) and job offer. Maximum total is 1,200 points. Read the full CRS calculation guide.\"\n   }\n  },\n  {\n   \"@type\": \"Question\",\n   \"name\": \"How many CRS points does a provincial nomination give?\",\n   \"acceptedAnswer\": {\n    \"@type\": \"Answer\",\n    \"text\": \"A provincial nomination (PNP) adds 600 CRS points instantly — virtually guaranteeing an ITA in the next Express Entry draw. Check which province best suits your profile using our Ontario CRS calculator or Alberta CRS calculator.\"\n   }\n  },\n  {\n   \"@type\": \"Question\",\n   \"name\": \"What is the minimum CRS score needed to get an ITA?\",\n   \"acceptedAnswer\": {\n    \"@type\": \"Answer\",\n    \"text\": \"There is no fixed minimum — the cutoff varies each draw. The latest draw (#{{LATEST_NUM}}, {{LATEST_DATE}}, {{LATEST_CAT}}) needed {{LATEST_CRS}}; recent CEC draws needed {{RANGE_CEC}}. Aim for 470+ for competitive chances. Monitor live cutoffs on our Express Entry cutoff scores page.\"\n   }\n  },\n  {\n   \"@type\": \"Question\",\n   \"name\": \"Can I calculate my CRS score without an IRCC account?\",\n   \"acceptedAnswer\": {\n    \"@type\": \"Answer\",\n    \"text\": \"Yes — this free CRS calculator requires no IRCC login, government account, or personal information. Enter your details and get an instant score. Your data is never stored. You can also verify results using the official IRCC CRS tool.\"\n   }\n  },\n  {\n   \"@type\": \"Question\",\n   \"name\": \"How can I improve my CRS score?\",\n   \"acceptedAnswer\": {\n    \"@type\": \"Answer\",\n    \"text\": \"Top strategies: (1) Improve IELTS/CELPIP scores — each CLB band adds 10–32 pts; (2) Get a Provincial Nomination (+600 pts); (3) Gain Canadian work experience in a high-wage occupation — from 3 Nov 2026 this is the Labour Market Integration factor; (4) Improve French language skills for a 25–50 pt bonus; (5) Add Canadian post-secondary education. Note: IRCC removed job-offer points in March 2025. See the full CRS score improvement guide.\"\n   }\n  }\n ]\n}") },
      { type: "application/ld+json", children: "{\n \"@context\": \"https://schema.org\",\n \"@type\": \"HowTo\",\n \"name\": \"How to Calculate Your CRS Score\",\n \"description\": \"Step-by-step guide to calculate your Comprehensive Ranking System (CRS) score for Canada Express Entry.\",\n \"step\": [\n  {\n   \"@type\": \"HowToStep\",\n   \"name\": \"Enter Personal Details\",\n   \"text\": \"Input your age, education level, marital status and Canadian work experience.\"\n  },\n  {\n   \"@type\": \"HowToStep\",\n   \"name\": \"Add Language Test Scores\",\n   \"text\": \"Select your test type (IELTS, CELPIP, TEF or TCF) and enter CLB scores for all four skills.\"\n  },\n  {\n   \"@type\": \"HowToStep\",\n   \"name\": \"Add Additional Points\",\n   \"text\": \"Select provincial nomination, sibling in Canada, French language bonuses or Canadian education if applicable.\"\n  },\n  {\n   \"@type\": \"HowToStep\",\n   \"name\": \"Get Your Score\",\n   \"text\": \"Click Calculate My CRS Score to see your instant result with a full section-by-section breakdown.\"\n  }\n ]\n}" },
      { type: "application/ld+json", children: "{\n \"@context\": \"https://schema.org\",\n \"@type\": \"Organization\",\n \"name\": \"CRS Score Calculator\",\n \"url\": \"https://crscalculator.site/\",\n \"logo\": \"https://crscalculator.site/logo.png\"\n}" }
    ],
  }),
  component: Page,
});

function Page() {
  return (
    <>
      <StaticPage html={pageHtml} js={pageJs} externalScripts={[]} />
    </>
  );
}
