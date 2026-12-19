import { createFileRoute } from "@tanstack/react-router";
import StaticPage from "@/components/StaticPage";
import pageHtml from "@/content/about.html?raw";
import pageJs from "@/content/about.pagejs.txt?raw";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      {
            "title": "About CRS Calculator - Who Builds This Free Tool"
      },
      {
            "name": "description",
            "content": "About CRS Score Calculator and its founder Mudit Agarwal: why it was built on the official IRCC grid and how the rules and draw data are kept current."
      },
      { "property": "og:title", "content": "About CRS Calculator - Who Builds This Free Tool" },
      { "property": "og:description", "content": "About CRS Score Calculator and its founder Mudit Agarwal: why it was built on the official IRCC grid and how the rules and draw data are kept current." },
      { "name": "twitter:title", "content": "About CRS Calculator - Who Builds This Free Tool" },
      { "name": "twitter:description", "content": "About CRS Score Calculator and its founder Mudit Agarwal: why it was built on the official IRCC grid and how the rules and draw data are kept current." },
      { "property": "og:url", "content": "https://crscalculator.site/about" },
      { "property": "og:type", "content": "website" },
      { "name": "twitter:card", "content": "summary_large_image" }
],
    links: [
      {
            "rel": "canonical",
            "href": "https://crscalculator.site/about"
      },
      {
            "rel": "preconnect",
            "href": "https://fonts.googleapis.com"
      },
      {
            "rel": "stylesheet",
            "href": "https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&display=swap"
      }
],
    scripts: [
      { type: "application/ld+json", children: "{\"@context\": \"https://schema.org\", \"@type\": \"AboutPage\", \"url\": \"https://crscalculator.site/about\", \"mainEntity\": {\"@type\": \"Person\", \"name\": \"Mudit Agarwal\", \"jobTitle\": \"Digital Marketer\", \"description\": \"Founder and editor of CRS Score Calculator. Digital marketer with lead-generation experience in the IELTS and migration space.\", \"worksFor\": {\"@type\": \"Organization\", \"name\": \"CRS Score Calculator\", \"url\": \"https://crscalculator.site\"}}}" },
      { type: "application/ld+json", children: "{\"@context\": \"https://schema.org\", \"@type\": \"BreadcrumbList\", \"itemListElement\": [{\"@type\": \"ListItem\", \"position\": 1, \"name\": \"Home\", \"item\": \"https://crscalculator.site/\"}, {\"@type\": \"ListItem\", \"position\": 2, \"name\": \"About CRS Calculator\", \"item\": \"https://crscalculator.site/about\"}]}" },
      
    ],
  }),
  component: Page,
});

function Page() {
  return <StaticPage kind="trust" html={pageHtml} js={pageJs} externalScripts={[]} />;
}
