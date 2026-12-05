import { createFileRoute } from "@tanstack/react-router";
import StaticPage from "@/components/StaticPage";
import RelatedGuides from "@/components/RelatedGuides";
import pageHtml from "@/content/manitoba_crs_calculator.html?raw";
import pageJs from "@/content/manitoba_crs_calculator.pagejs.txt?raw";

export const Route = createFileRoute("/manitoba-crs-calculator")({
  head: () => ({
    meta: [
      {
            "title": "Manitoba CRS Calculator 2026 - MPNP Points Tool"
      },
      {
            "name": "description",
            "content": "Manitoba CRS calculator for MPNP applicants. Score your Express Entry profile with the +600 Manitoba nomination and see the latest MPNP draw cutoffs."
      },
      {
            "name": "robots",
            "content": "index,follow,max-image-preview:large,max-snippet:-1,max-video-preview:-1"
      },
      {
            "name": "theme-color",
            "content": "#c40000"
      },
      {
            "name": "author",
            "content": "CRS Calculator"
      },
      {
            "name": "format-detection",
            "content": "telephone=no"
      },
      {
            "property": "og:type",
            "content": "website"
      },
      {
            "property": "og:title",
            "content": "Manitoba CRS Calculator 2026 - MPNP Points Tool"
      },
      {
            "property": "og:description",
            "content": "Manitoba CRS calculator for MPNP applicants. Score your Express Entry profile with the +600 Manitoba nomination and see the latest MPNP draw cutoffs."
      },
      {
            "property": "og:url",
            "content": "https://crscalculator.site/manitoba-crs-calculator"
      },
      {
            "property": "og:site_name",
            "content": "CRS Calculator"
      },
      {
            "property": "og:image",
            "content": "https://crscalculator.site/og-image.jpg"
      },
      {
            "name": "twitter:card",
            "content": "summary_large_image"
      },
      {
            "name": "twitter:title",
            "content": "Manitoba CRS Calculator 2026 - MPNP Points Tool"
      },
      {
            "name": "twitter:description",
            "content": "Manitoba CRS calculator for MPNP applicants. Score your Express Entry profile with the +600 Manitoba nomination and see the latest MPNP draw cutoffs."
      },
      {
            "name": "twitter:image",
            "content": "https://crscalculator.site/og-image.jpg"
      }
],
    links: [
      {
            "rel": "canonical",
            "href": "https://crscalculator.site/manitoba-crs-calculator"
      },
      {
            "rel": "icon",
            "href": "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 64 64'%3E%3Crect width='64' height='64' rx='12' fill='%23c40000'/%3E%3Cpath d='M18 20h28v6H18zm0 9h20v6H18zm0 9h28v6H18z' fill='white'/%3E%3C/svg%3E",
            "type": "image/svg+xml"
      },
      {
            "rel": "apple-touch-icon",
            "href": "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 180 180'%3E%3Crect width='180' height='180' rx='32' fill='%23c40000'/%3E%3Cpath d='M42 52h96v18H42zm0 30h68v18H42zm0 30h96v18H42z' fill='white'/%3E%3C/svg%3E"
      }
],
    scripts: [
      { type: "application/ld+json", children: "{\"@context\": \"https://schema.org\", \"@type\": \"BreadcrumbList\", \"itemListElement\": [{\"@type\": \"ListItem\", \"position\": 1, \"name\": \"Home\", \"item\": \"https://crscalculator.site/\"}, {\"@type\": \"ListItem\", \"position\": 2, \"name\": \"PNP CRS Calculator\", \"item\": \"https://crscalculator.site/pnp-crs-calculator\"}, {\"@type\": \"ListItem\", \"position\": 3, \"name\": \"Manitoba CRS Calculator 2026\", \"item\": \"https://crscalculator.site/manitoba-crs-calculator\"}]}" },
      { type: "application/ld+json", children: "{\n \"@context\": \"https://schema.org\",\n \"@type\": \"WebSite\",\n \"name\": \"CRS Calculator\",\n \"url\": \"https://crscalculator.site/\",\n \"potentialAction\": {\n  \"@type\": \"SearchAction\",\n  \"target\": \"/?q={search_term_string}\",\n  \"query-input\": \"required name=search_term_string\"\n }\n}" },
      { type: "application/ld+json", children: "{\n \"@context\": \"https://schema.org\",\n \"@type\": \"WebPage\",\n \"name\": \"Manitoba CRS Calculator 2026 – MPNP Express Entry Stream Points Tool\",\n \"url\": \"https://crscalculator.site/manitoba-crs-calculator\",\n \"description\": \"Free Manitoba CRS calculator for MPNP Express Entry Stream. Estimate your CRS score with education, language, work experience and age points for Canada PR.\",\n \"isPartOf\": {\n  \"@type\": \"WebSite\",\n  \"name\": \"CRS Calculator\",\n  \"url\": \"https://crscalculator.site/\"\n },\n \"about\": [\n  {\n   \"@type\": \"Thing\",\n   \"name\": \"Manitoba CRS calculator\"\n  },\n  {\n   \"@type\": \"Thing\",\n   \"name\": \"MPNP Express Entry Stream\"\n  },\n  {\n   \"@type\": \"Thing\",\n   \"name\": \"Manitoba PNP CRS score\"\n  },\n  {\n   \"@type\": \"Thing\",\n   \"name\": \"Canada Express Entry CRS points\"\n  }\n ],\n \"speakable\": {\n  \"@type\": \"SpeakableSpecification\",\n  \"cssSelector\": [\n   \"h1\",\n   \".hero p\",\n   \".faq summary\"\n  ]\n }\n}" },
      { type: "application/ld+json", children: "{\n \"@context\": \"https://schema.org\",\n \"@type\": \"SoftwareApplication\",\n \"name\": \"Manitoba CRS Calculator 2026\",\n \"applicationCategory\": \"CalculatorApplication\",\n \"operatingSystem\": \"Web\",\n \"url\": \"https://crscalculator.site/manitoba-crs-calculator\",\n \"description\": \"Free Manitoba PNP Express Entry Stream CRS calculator. Estimate your Canada PR CRS score instantly with age, education, language and work experience.\",\n \"offers\": {\n  \"@type\": \"Offer\",\n  \"price\": \"0\",\n  \"priceCurrency\": \"USD\"\n },\n \"publisher\": {\n  \"@type\": \"Organization\",\n  \"name\": \"CRS Calculator\",\n  \"url\": \"https://crscalculator.site/\"\n },\n \"featureList\": [\n  \"Manitoba MPNP CRS score estimation\",\n  \"MPNP Express Entry Stream points\",\n  \"Language CLB to CRS conversion\",\n  \"600-point PNP nomination bonus\",\n  \"Mobile-friendly instant calculation\"\n ]\n}" },
      { type: "application/ld+json", children: "{\n \"@context\": \"https://schema.org\",\n \"@type\": \"FAQPage\",\n \"mainEntity\": [\n  {\n   \"@type\": \"Question\",\n   \"name\": \"What is the Manitoba CRS calculator?\",\n   \"acceptedAnswer\": {\n    \"@type\": \"Answer\",\n    \"text\": \"It estimates your Comprehensive Ranking System score for the MPNP Express Entry Stream to assess your chances of receiving a Manitoba provincial nomination for Canada PR.\"\n   }\n  },\n  {\n   \"@type\": \"Question\",\n   \"name\": \"What is a good CRS score for Manitoba?\",\n   \"acceptedAnswer\": {\n    \"@type\": \"Answer\",\n    \"text\": \"A score above 450 gives you a reasonable MPNP EOI pool chance. A Manitoba nomination adds 600 CRS points, making almost any profile competitive for a federal ITA.\"\n   }\n  },\n  {\n   \"@type\": \"Question\",\n   \"name\": \"Does Manitoba use the federal CRS?\",\n   \"acceptedAnswer\": {\n    \"@type\": \"Answer\",\n    \"text\": \"Yes. The MPNP Express Entry Stream uses the standard federal CRS framework. Manitoba adds 600 points when it nominates a candidate.\"\n   }\n  },\n  {\n   \"@type\": \"Question\",\n   \"name\": \"How can I improve my CRS score for Manitoba?\",\n   \"acceptedAnswer\": {\n    \"@type\": \"Answer\",\n    \"text\": \"Improve IELTS score to CLB 9+, gain Canadian work experience, complete a Canadian study program, or obtain an LMIA-supported Manitoba job offer.\"\n   }\n  },\n  {\n   \"@type\": \"Question\",\n   \"name\": \"Is this Manitoba CRS calculator accurate?\",\n   \"acceptedAnswer\": {\n    \"@type\": \"Answer\",\n    \"text\": \"This tool is based on the official IRCC CRS points grid and MPNP guidelines. Always verify with the IRCC official tool before filing your Express Entry profile.\"\n   }\n  }\n ]\n}" },
      { type: "application/ld+json", children: "{\n \"@context\": \"https://schema.org\",\n \"@type\": \"WebApplication\",\n \"name\": \"Manitoba CRS Calculator 2026 - MPNP Points Tool\",\n \"url\": \"https://crscalculator.site/manitoba-crs-calculator\",\n \"description\": \"Manitoba CRS calculator for MPNP applicants. Score your Express Entry profile with the +600 Manitoba nomination and see the latest MPNP draw cutoffs.\",\n \"applicationCategory\": \"UtilityApplication\",\n \"operatingSystem\": \"All\",\n \"browserRequirements\": \"Requires JavaScript\",\n \"offers\": {\n  \"@type\": \"Offer\",\n  \"price\": \"0\",\n  \"priceCurrency\": \"CAD\"\n },\n \"publisher\": {\n  \"@type\": \"Organization\",\n  \"name\": \"CRS Score Calculator\",\n  \"url\": \"https://crscalculator.site/\"\n }\n}" }
    ],
  }),
  component: Page,
});

function Page() {
  return (
    <>
      <StaticPage html={pageHtml} js={pageJs} externalScripts={[]} />
      <RelatedGuides path="/manitoba-crs-calculator" />
    </>
  );
}
