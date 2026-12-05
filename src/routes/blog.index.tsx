import { createFileRoute } from "@tanstack/react-router";
import StaticPage from "@/components/StaticPage";
import pageHtml from "@/content/blog__index.html?raw";
import pageJs from "@/content/blog__index.pagejs.txt?raw";

export const Route = createFileRoute("/blog/")({
  head: () => ({
    meta: [
      {
            "title": "CRS & Express Entry Blog - Draws, Points, Score Tips"
      },
      {
            "name": "description",
            "content": "Express Entry guides written for real applicants: CRS cutoffs, age and education points, spouse factors, and proven ways to boost your score."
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
            "content": "CRS & Express Entry Blog - Draws, Points, Score Tips"
      },
      {
            "property": "og:description",
            "content": "Express Entry guides written for real applicants: CRS cutoffs, age and education points, spouse factors, and proven ways to boost your score."
      },
      {
            "property": "og:url",
            "content": "https://crscalculator.site/blog"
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
            "content": "CRS & Express Entry Blog - Draws, Points, Score Tips"
      },
      {
            "name": "twitter:description",
            "content": "Express Entry guides written for real applicants: CRS cutoffs, age and education points, spouse factors, and proven ways to boost your score."
      },
      {
            "name": "twitter:image",
            "content": "https://crscalculator.site/og-image.jpg"
      }
],
    links: [
      {
            "rel": "canonical",
            "href": "https://crscalculator.site/blog"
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
      { type: "application/ld+json", children: "{\"@context\": \"https://schema.org\", \"@type\": \"BreadcrumbList\", \"itemListElement\": [{\"@type\": \"ListItem\", \"position\": 1, \"name\": \"Home\", \"item\": \"https://crscalculator.site/\"}, {\"@type\": \"ListItem\", \"position\": 2, \"name\": \"Blog\", \"item\": \"https://crscalculator.site/blog\"}, {\"@type\": \"ListItem\", \"position\": 3, \"name\": \"CRS & Express Entry Blog\", \"item\": \"https://crscalculator.site/blog/index\"}]}" },
      { type: "application/ld+json", children: "{\n \"@context\": \"https://schema.org\",\n \"@graph\": [\n  {\n   \"@type\": \"CollectionPage\",\n   \"@id\": \"https://crscalculator.site/blog#webpage\",\n   \"url\": \"https://crscalculator.site/blog\",\n   \"name\": \"Blog – Canada Express Entry CRS Score Tips & Updates\",\n   \"description\": \"Archive page for CRS score guides, Express Entry tips, draw cutoffs, minimum CRS score articles, spouse points, age points, education guides, and language test scoring.\",\n   \"isPartOf\": {\n    \"@type\": \"WebSite\",\n    \"name\": \"CRS Calculator\",\n    \"url\": \"https://crscalculator.site/\"\n   },\n   \"inLanguage\": \"en-CA\",\n   \"about\": [\n    {\n     \"@type\": \"Thing\",\n     \"name\": \"CRS Score\"\n    },\n    {\n     \"@type\": \"Thing\",\n     \"name\": \"Express Entry\"\n    },\n    {\n     \"@type\": \"Thing\",\n     \"name\": \"Canada PR\"\n    },\n    {\n     \"@type\": \"Thing\",\n     \"name\": \"CRS Improvement Tips\"\n    }\n   ]\n  },\n  {\n   \"@type\": \"ItemList\",\n   \"name\": \"CRS Calculator Blog Articles\",\n   \"itemListOrder\": \"https://schema.org/ItemListOrderDescending\",\n   \"numberOfItems\": 7,\n   \"itemListElement\": [\n    {\n     \"@type\": \"ListItem\",\n     \"position\": 1,\n     \"url\": \"https://crscalculator.site/blog/improve-crs-score-tips\",\n     \"name\": \"How to Improve CRS Score 2026 – 10 Proven Ways to Boost Canada Express Entry Points\"\n    },\n    {\n     \"@type\": \"ListItem\",\n     \"position\": 2,\n     \"url\": \"https://crscalculator.site/blog/minimum-crs-score\",\n     \"name\": \"Minimum CRS Score for Canada PR – What You Need to Know\"\n    },\n    {\n     \"@type\": \"ListItem\",\n     \"position\": 3,\n     \"url\": \"https://crscalculator.site/blog/express-entry-cutoff-history\",\n     \"name\": \"Express Entry Cutoff History 2015–2026 – CRS Score Trends by Draw\"\n    },\n    {\n     \"@type\": \"ListItem\",\n     \"position\": 4,\n     \"url\": \"https://crscalculator.site/blog/crs-score-language-test\",\n     \"name\": \"CRS Score Language Test Guide – IELTS, CELPIP, TEF & TCF Points\"\n    },\n    {\n     \"@type\": \"ListItem\",\n     \"position\": 5,\n     \"url\": \"https://crscalculator.site/blog/crs-score-education\",\n     \"name\": \"CRS Score Education Points Guide – Degrees, Diplomas, ECA & Canada Study Bonus\"\n    },\n    {\n     \"@type\": \"ListItem\",\n     \"position\": 6,\n     \"url\": \"https://crscalculator.site/blog/crs-score-with-spouse\",\n     \"name\": \"CRS Score with Spouse – How Marriage Changes Canada Express Entry Points\"\n    },\n    {\n     \"@type\": \"ListItem\",\n     \"position\": 7,\n     \"url\": \"https://crscalculator.site/blog/crs-score-by-age\",\n     \"name\": \"CRS Score by Age – How Age Affects Your Express Entry Points\"\n    }\n   ]\n  },\n  {\n   \"@type\": \"FAQPage\",\n   \"mainEntity\": [\n    {\n     \"@type\": \"Question\",\n     \"name\": \"What can I learn from this CRS blog archive?\",\n     \"acceptedAnswer\": {\n      \"@type\": \"Answer\",\n      \"text\": \"You can explore Express Entry score guides, CRS improvement strategies, draw cutoff history, spouse factors, age points, education points, language scoring, and minimum CRS score guidance for Canada PR.\"\n     }\n    },\n    {\n     \"@type\": \"Question\",\n     \"name\": \"Which article should I read first if my CRS score is low?\",\n     \"acceptedAnswer\": {\n      \"@type\": \"Answer\",\n      \"text\": \"Start with the How to Improve CRS Score guide, then review the Minimum CRS Score article and the Provincial Nominee Program calculator for higher-point pathways.\"\n     }\n    },\n    {\n     \"@type\": \"Question\",\n     \"name\": \"Where can I see the latest draw cutoffs?\",\n     \"acceptedAnswer\": {\n      \"@type\": \"Answer\",\n      \"text\": \"Use the CRS cutoff scores page and Express Entry draws tracker for the most recent cutoff and invitation data.\"\n     }\n    }\n   ]\n  }\n ]\n}" }
    ],
  }),
  component: Page,
});

function Page() {
  return <StaticPage html={pageHtml} js={pageJs} externalScripts={[]} />;
}
