import { createFileRoute } from "@tanstack/react-router";
import StaticPage from "@/components/StaticPage";
import pageHtml from "@/content/nova_scotia_crs_calculator.html?raw";
import pageJs from "@/content/nova_scotia_crs_calculator.pagejs.txt?raw";

export const Route = createFileRoute("/nova-scotia-crs-calculator")({
  head: () => ({
    meta: [
      {
            "title": "Nova Scotia CRS Calculator 2026 - NSNP Points"
      },
      {
            "name": "description",
            "content": "Nova Scotia CRS calculator for NSNP candidates. Calculate your Express Entry score with the +600 nomination and check current Nova Scotia cutoffs."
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
            "content": "Nova Scotia CRS Calculator 2026 - NSNP Points"
      },
      {
            "property": "og:description",
            "content": "Nova Scotia CRS calculator for NSNP candidates. Calculate your Express Entry score with the +600 nomination and check current Nova Scotia cutoffs."
      },
      {
            "property": "og:url",
            "content": "https://crscalculator.site/nova-scotia-crs-calculator"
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
            "content": "Nova Scotia CRS Calculator 2026 - NSNP Points"
      },
      {
            "name": "twitter:description",
            "content": "Nova Scotia CRS calculator for NSNP candidates. Calculate your Express Entry score with the +600 nomination and check current Nova Scotia cutoffs."
      },
      {
            "name": "twitter:image",
            "content": "https://crscalculator.site/og-image.jpg"
      }
],
    links: [
      {
            "rel": "canonical",
            "href": "https://crscalculator.site/nova-scotia-crs-calculator"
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
      { type: "application/ld+json", children: "{\"@context\": \"https://schema.org\", \"@type\": \"BreadcrumbList\", \"itemListElement\": [{\"@type\": \"ListItem\", \"position\": 1, \"name\": \"Home\", \"item\": \"https://crscalculator.site/\"}, {\"@type\": \"ListItem\", \"position\": 2, \"name\": \"PNP CRS Calculator\", \"item\": \"https://crscalculator.site/pnp-crs-calculator\"}, {\"@type\": \"ListItem\", \"position\": 3, \"name\": \"Nova Scotia CRS Calculator 2026\", \"item\": \"https://crscalculator.site/nova-scotia-crs-calculator\"}]}" },
      { type: "application/ld+json", children: "{\n \"@context\": \"https://schema.org\",\n \"@type\": \"WebSite\",\n \"name\": \"CRS Calculator\",\n \"url\": \"https://crscalculator.site/\",\n \"potentialAction\": {\n  \"@type\": \"SearchAction\",\n  \"target\": \"/?q={search_term_string}\",\n  \"query-input\": \"required name=search_term_string\"\n }\n}" },
      { type: "application/ld+json", children: "{\n \"@context\": \"https://schema.org\",\n \"@type\": \"WebPage\",\n \"name\": \"Nova Scotia CRS Calculator 2026 – NSNP Express Entry Stream Points Tool\",\n \"url\": \"https://crscalculator.site/nova-scotia-crs-calculator\",\n \"description\": \"Free Nova Scotia CRS calculator for NSNP Express Entry Stream. Estimate your Canada PR CRS score with education, language CLB, work experience and age points.\",\n \"isPartOf\": {\n  \"@type\": \"WebSite\",\n  \"name\": \"CRS Calculator\",\n  \"url\": \"https://crscalculator.site/\"\n },\n \"about\": [\n  {\n   \"@type\": \"Thing\",\n   \"name\": \"Nova Scotia CRS calculator\"\n  },\n  {\n   \"@type\": \"Thing\",\n   \"name\": \"NSNP Express Entry Stream\"\n  },\n  {\n   \"@type\": \"Thing\",\n   \"name\": \"Nova Scotia PNP CRS score\"\n  },\n  {\n   \"@type\": \"Thing\",\n   \"name\": \"Canada Express Entry CRS points\"\n  },\n  {\n   \"@type\": \"Thing\",\n   \"name\": \"Nova Scotia Nominee Program\"\n  }\n ],\n \"speakable\": {\n  \"@type\": \"SpeakableSpecification\",\n  \"cssSelector\": [\n   \"h1\",\n   \".hero p\",\n   \".faq summary\"\n  ]\n }\n}" },
      { type: "application/ld+json", children: "{\n \"@context\": \"https://schema.org\",\n \"@type\": \"SoftwareApplication\",\n \"name\": \"Nova Scotia CRS Calculator 2026\",\n \"applicationCategory\": \"CalculatorApplication\",\n \"operatingSystem\": \"Web\",\n \"url\": \"https://crscalculator.site/nova-scotia-crs-calculator\",\n \"description\": \"Free Nova Scotia NSNP Express Entry Stream CRS calculator. Estimate your Canada PR score instantly with age, education, language CLB and work experience.\",\n \"offers\": {\n  \"@type\": \"Offer\",\n  \"price\": \"0\",\n  \"priceCurrency\": \"USD\"\n },\n \"publisher\": {\n  \"@type\": \"Organization\",\n  \"name\": \"CRS Calculator\",\n  \"url\": \"https://crscalculator.site/\"\n },\n \"featureList\": [\n  \"Nova Scotia NSNP CRS score estimation\",\n  \"NSNP Express Entry Stream points\",\n  \"Language CLB to CRS conversion\",\n  \"600-point NSNP nomination bonus\",\n  \"Three-level eligibility banner\",\n  \"Mobile-friendly instant calculation\"\n ]\n}" },
      { type: "application/ld+json", children: "{\n \"@context\": \"https://schema.org\",\n \"@type\": \"FAQPage\",\n \"mainEntity\": [\n  {\n   \"@type\": \"Question\",\n   \"name\": \"How does Nova Scotia pick candidates from Express Entry?\",\n   \"acceptedAnswer\": {\n    \"@type\": \"Answer\",\n    \"text\": \"It reviews profiles in the federal pool and issues Notifications of Interest to people who match its labour needs and criteria; those who are nominated can then apply to the province.\"\n   }\n  },\n  {\n   \"@type\": \"Question\",\n   \"name\": \"Is a low CRS score a problem in Nova Scotia?\",\n   \"acceptedAnswer\": {\n    \"@type\": \"Answer\",\n    \"text\": \"The province selects on occupation, experience and other criteria, so a lower federal score is not necessarily disqualifying, though it matters if you also hope for a federal draw.\"\n   }\n  },\n  {\n   \"@type\": \"Question\",\n   \"name\": \"Does speaking French help?\",\n   \"acceptedAnswer\": {\n    \"@type\": \"Answer\",\n    \"text\": \"Yes. French ability can add federal points, and Nova Scotia has a long-established French-speaking community, so it is worth recording accurately.\"\n   }\n  },\n  {\n   \"@type\": \"Question\",\n   \"name\": \"What does a nomination add?\",\n   \"acceptedAnswer\": {\n    \"@type\": \"Answer\",\n    \"text\": \"600 CRS points. The invitation to apply for permanent residence still comes from IRCC.\"\n   }\n  },\n  {\n   \"@type\": \"Question\",\n   \"name\": \"How accurate is this estimate?\",\n   \"acceptedAnswer\": {\n    \"@type\": \"Answer\",\n    \"text\": \"It follows IRCC’s grid, but provincial criteria change. Confirm with the official CRS tool and the NSNP site before you decide anything.\"\n   }\n  }\n ]\n}" },
      { type: "application/ld+json", children: "{\n \"@context\": \"https://schema.org\",\n \"@type\": \"WebApplication\",\n \"name\": \"Nova Scotia CRS Calculator 2026 - NSNP Points\",\n \"url\": \"https://crscalculator.site/nova-scotia-crs-calculator\",\n \"description\": \"Nova Scotia CRS calculator for NSNP candidates. Calculate your Express Entry score with the +600 nomination and check current Nova Scotia cutoffs.\",\n \"applicationCategory\": \"UtilityApplication\",\n \"operatingSystem\": \"All\",\n \"browserRequirements\": \"Requires JavaScript\",\n \"offers\": {\n  \"@type\": \"Offer\",\n  \"price\": \"0\",\n  \"priceCurrency\": \"CAD\"\n },\n \"publisher\": {\n  \"@type\": \"Organization\",\n  \"name\": \"CRS Score Calculator\",\n  \"url\": \"https://crscalculator.site/\"\n }\n}" }
    ],
  }),
  component: Page,
});

function Page() {
  return <StaticPage html={pageHtml} js={pageJs} externalScripts={[]} />;
}
