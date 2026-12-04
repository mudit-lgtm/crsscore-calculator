import { createFileRoute } from "@tanstack/react-router";
import StaticPage from "@/components/StaticPage";
import RelatedGuides from "@/components/RelatedGuides";
import pageHtml from "@/content/saskatchewan_crs_calculator.html?raw";
import pageJs from "@/content/saskatchewan_crs_calculator.pagejs.txt?raw";

export const Route = createFileRoute("/saskatchewan-crs-calculator")({
  head: () => ({
    meta: [
      {
            "title": "Saskatchewan CRS Calculator 2026 - SINP Points"
      },
      {
            "name": "description",
            "content": "Saskatchewan CRS calculator for SINP candidates. Calculate your Express Entry score with the +600 SINP nomination and check the current SINP cutoffs."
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
            "content": "Saskatchewan CRS Calculator 2026 - SINP Points"
      },
      {
            "property": "og:description",
            "content": "Saskatchewan CRS calculator for SINP candidates. Calculate your Express Entry score with the +600 SINP nomination and check the current SINP cutoffs."
      },
      {
            "property": "og:url",
            "content": "https://crscalculator.site/saskatchewan-crs-calculator"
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
            "content": "Saskatchewan CRS Calculator 2026 - SINP Points"
      },
      {
            "name": "twitter:description",
            "content": "Saskatchewan CRS calculator for SINP candidates. Calculate your Express Entry score with the +600 SINP nomination and check the current SINP cutoffs."
      },
      {
            "name": "twitter:image",
            "content": "https://crscalculator.site/og-image.jpg"
      }
],
    links: [
      {
            "rel": "canonical",
            "href": "https://crscalculator.site/saskatchewan-crs-calculator"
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
      { type: "application/ld+json", children: "{\n  \"@context\": \"https://schema.org\",\n  \"@type\": \"WebSite\",\n  \"name\": \"CRS Calculator\",\n  \"url\": \"/\",\n  \"potentialAction\": {\n    \"@type\": \"SearchAction\",\n    \"target\": \"/?q={search_term_string}\",\n    \"query-input\": \"required name=search_term_string\"\n  }\n}" },
      { type: "application/ld+json", children: "{\n  \"@context\": \"https://schema.org\",\n  \"@type\": \"BreadcrumbList\",\n  \"itemListElement\": [\n    { \"@type\": \"ListItem\", \"position\": 1, \"name\": \"Home\", \"item\": \"/\" },\n    { \"@type\": \"ListItem\", \"position\": 2, \"name\": \"PNP Calculators\", \"item\": \"/pnp-crs-calculator\" },\n    { \"@type\": \"ListItem\", \"position\": 3, \"name\": \"Saskatchewan CRS Calculator\", \"item\": \"/saskatchewan-crs-calculator\" }\n  ]\n}" },
      { type: "application/ld+json", children: "{\n  \"@context\": \"https://schema.org\",\n  \"@type\": \"WebPage\",\n  \"name\": \"Saskatchewan CRS Calculator 2026 \u2013 SINP Express Entry Points Tool\",\n  \"url\": \"/saskatchewan-crs-calculator\",\n  \"description\": \"Free Saskatchewan SINP CRS calculator. Estimate your Canada PR score with education, language CLB, work experience and age points for the SINP Express Entry stream.\",\n  \"isPartOf\": { \"@type\": \"WebSite\", \"name\": \"CRS Calculator\", \"url\": \"/\" },\n  \"about\": [\n    { \"@type\": \"Thing\", \"name\": \"Saskatchewan CRS calculator\" },\n    { \"@type\": \"Thing\", \"name\": \"SINP Express Entry Sub-Category\" },\n    { \"@type\": \"Thing\", \"name\": \"Saskatchewan PNP CRS score\" },\n    { \"@type\": \"Thing\", \"name\": \"Canada Express Entry CRS points\" }\n  ],\n  \"speakable\": {\n    \"@type\": \"SpeakableSpecification\",\n    \"cssSelector\": [\"h1\", \".hero p\", \".faq summary\"]\n  }\n}" },
      { type: "application/ld+json", children: "{\n  \"@context\": \"https://schema.org\",\n  \"@type\": \"SoftwareApplication\",\n  \"name\": \"Saskatchewan CRS Calculator 2026\",\n  \"applicationCategory\": \"CalculatorApplication\",\n  \"operatingSystem\": \"Web\",\n  \"url\": \"/saskatchewan-crs-calculator\",\n  \"description\": \"Free Saskatchewan SINP Express Entry CRS calculator. Estimate Canada PR CRS score instantly with age, education, language CLB and work experience.\",\n  \"offers\": { \"@type\": \"Offer\", \"price\": \"0\", \"priceCurrency\": \"USD\" },\n  \"publisher\": { \"@type\": \"Organization\", \"name\": \"CRS Calculator\", \"url\": \"/\" },\n  \"featureList\": [\n    \"Saskatchewan SINP CRS score estimation\",\n    \"SINP Express Entry Sub-Category points\",\n    \"Language CLB to CRS conversion\",\n    \"600-point SINP nomination bonus\",\n    \"Saskatchewan connection bonus field\",\n    \"Three-level eligibility banner\",\n    \"Auto-calculates on dropdown change\"\n  ]\n}" },
      { type: "application/ld+json", children: "{\"@context\": \"https://schema.org\", \"@type\": \"FAQPage\", \"mainEntity\": [{\"@type\": \"Question\", \"name\": \"Does Saskatchewan use the CRS to select people?\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"Not on its own. Saskatchewan has its own points grid and occupation priorities for the SINP; the federal CRS is what IRCC uses to rank you for an invitation, and a nomination adds 600 points to it.\"}}, {\"@type\": \"Question\", \"name\": \"Which occupations does Saskatchewan favour?\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"Health care, agriculture, trucking and transport, the skilled trades and technology have featured in its priorities. They change, so check the SINP\\u2019s current in-demand list.\"}}, {\"@type\": \"Question\", \"name\": \"Do I need to already live in Saskatchewan?\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"Not for every route, but ties to the province such as work, study or family help. Candidates already working there often have an advantage.\"}}, {\"@type\": \"Question\", \"name\": \"What does a nomination do to my CRS score?\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"It adds 600 points. Your other points do not change, and the final invitation still comes from IRCC.\"}}, {\"@type\": \"Question\", \"name\": \"How should I use this estimate?\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"As a planning aid. Confirm every figure against the official IRCC CRS tool and the SINP site before you act.\"}}]}" },
      { type: "application/ld+json", children: "{\"@context\": \"https://schema.org\", \"@type\": \"WebApplication\", \"name\": \"Saskatchewan CRS Calculator 2026 - SINP Points\", \"url\": \"https://crscalculator.site/saskatchewan-crs-calculator\", \"description\": \"Saskatchewan CRS calculator for SINP candidates. Calculate your Express Entry score with the +600 SINP nomination and check the current SINP cutoffs.\", \"applicationCategory\": \"UtilityApplication\", \"operatingSystem\": \"All\", \"browserRequirements\": \"Requires JavaScript\", \"offers\": {\"@type\": \"Offer\", \"price\": \"0\", \"priceCurrency\": \"CAD\"}, \"publisher\": {\"@type\": \"Organization\", \"name\": \"CRS Score Calculator\", \"url\": \"https://crscalculator.site/\"}}" }
    ],
  }),
  component: Page,
});

function Page() {
  return (
    <>
      <StaticPage html={pageHtml} js={pageJs} externalScripts={[]} />
      <RelatedGuides path="/saskatchewan-crs-calculator" />
    </>
  );
}
