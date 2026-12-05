import { createFileRoute } from "@tanstack/react-router";
import StaticPage from "@/components/StaticPage";
import RelatedGuides from "@/components/RelatedGuides";
import pageHtml from "@/content/blog__crs_score_education.html?raw";
import pageJs from "@/content/blog__crs_score_education.pagejs.txt?raw";

export const Route = createFileRoute("/blog/crs-score-education")({
  head: () => ({
    meta: [
      {
            "title": "CRS Points for Education - Degrees, ECA and Bonuses"
      },
      {
            "name": "description",
            "content": "How many CRS points each education level earns, plus ECA rules and Canadian study bonuses. Find out what a second degree is really worth in points."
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
            "content": "article"
      },
      {
            "property": "og:title",
            "content": "CRS Points for Education - Degrees, ECA and Bonuses"
      },
      {
            "property": "og:description",
            "content": "How many CRS points each education level earns, plus ECA rules and Canadian study bonuses. Find out what a second degree is really worth in points."
      },
      {
            "property": "og:url",
            "content": "https://crscalculator.site/blog/crs-score-education"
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
            "property": "article:published_time",
            "content": "2026-01-01T00:00:00+00:00"
      },
      {
            "property": "article:modified_time",
            "content": "2026-04-01T00:00:00+00:00"
      },
      {
            "name": "twitter:card",
            "content": "summary_large_image"
      },
      {
            "name": "twitter:title",
            "content": "CRS Points for Education - Degrees, ECA and Bonuses"
      },
      {
            "name": "twitter:description",
            "content": "How many CRS points each education level earns, plus ECA rules and Canadian study bonuses. Find out what a second degree is really worth in points."
      },
      {
            "name": "twitter:image",
            "content": "https://crscalculator.site/og-image.jpg"
      }
],
    links: [
      {
            "rel": "canonical",
            "href": "https://crscalculator.site/blog/crs-score-education"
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
      { type: "application/ld+json", children: "{\"@context\": \"https://schema.org\", \"@type\": \"BreadcrumbList\", \"itemListElement\": [{\"@type\": \"ListItem\", \"position\": 1, \"name\": \"Home\", \"item\": \"https://crscalculator.site/\"}, {\"@type\": \"ListItem\", \"position\": 2, \"name\": \"Blog\", \"item\": \"https://crscalculator.site/blog\"}, {\"@type\": \"ListItem\", \"position\": 3, \"name\": \"CRS Points for Education\", \"item\": \"https://crscalculator.site/blog/crs-score-education\"}]}" },
      { type: "application/ld+json", children: "{\n \"@context\": \"https://schema.org\",\n \"@type\": \"Article\",\n \"headline\": \"CRS Score for Education 2026 – How Education Affects Canada Express Entry Points\",\n \"description\": \"How does education affect CRS score for Canada Express Entry? Full 2026 education points table from IRCC. PhD=150 pts, Master's=135, Bachelor's=120, High School=28. Includes Canadian edu bonus, skill transferability, ECA guide and interactive checker.\",\n \"url\": \"https://crscalculator.site/blog/crs-score-education\",\n \"datePublished\": \"2026-01-01\",\n \"dateModified\": \"2026-04-01\",\n \"author\": {\n  \"@type\": \"Organization\",\n  \"name\": \"CRS Calculator\",\n  \"url\": \"https://crscalculator.site/\"\n },\n \"publisher\": {\n  \"@type\": \"Organization\",\n  \"name\": \"CRS Calculator\",\n  \"url\": \"https://crscalculator.site/\",\n  \"logo\": {\n   \"@type\": \"ImageObject\",\n   \"url\": \"https://crscalculator.site/og-image.jpg\"\n  }\n },\n \"mainEntityOfPage\": {\n  \"@type\": \"WebPage\",\n  \"@id\": \"https://crscalculator.site/blog/crs-score-education\"\n },\n \"about\": [\n  {\n   \"@type\": \"Thing\",\n   \"name\": \"CRS score for education\"\n  },\n  {\n   \"@type\": \"Thing\",\n   \"name\": \"Express Entry education points 2026\"\n  },\n  {\n   \"@type\": \"Thing\",\n   \"name\": \"CRS education points table Canada\"\n  },\n  {\n   \"@type\": \"Thing\",\n   \"name\": \"How education affects Express Entry CRS score\"\n  }\n ],\n \"speakable\": {\n  \"@type\": \"SpeakableSpecification\",\n  \"cssSelector\": [\n   \"h1\",\n   \".post-lead\",\n   \".info-box.blue\",\n   \".faq summary\"\n  ]\n }\n}" },
      { type: "application/ld+json", children: "{\n \"@context\": \"https://schema.org\",\n \"@type\": \"FAQPage\",\n \"mainEntity\": [\n  {\n   \"@type\": \"Question\",\n   \"name\": \"How many CRS points do I get for a bachelor's degree?\",\n   \"acceptedAnswer\": {\n    \"@type\": \"Answer\",\n    \"text\": \"A 3-year or longer bachelor's degree earns 120 CRS points without a spouse, or 112 points with a spouse. A 2-year bachelor's earns 98 pts and a 1-year credential earns 90 pts, per the official IRCC CRS grid.\"\n   }\n  },\n  {\n   \"@type\": \"Question\",\n   \"name\": \"Does a master's degree give more CRS points than a bachelor's?\",\n   \"acceptedAnswer\": {\n    \"@type\": \"Answer\",\n    \"text\": \"Yes. A master's degree earns 135 CRS points (without spouse) versus 120 pts for a 3-year bachelor's — a 15-point increase. A PhD earns 150 pts, which is 30 pts more than a bachelor's degree.\"\n   }\n  },\n  {\n   \"@type\": \"Question\",\n   \"name\": \"Does a Canadian degree give extra CRS points?\",\n   \"acceptedAnswer\": {\n    \"@type\": \"Answer\",\n    \"text\": \"Yes. A Canadian post-secondary credential of 3+ years adds 30 bonus CRS points under Section C. A 1–2 year Canadian credential adds 15 bonus points. Foreign credentials do not receive this bonus.\"\n   }\n  },\n  {\n   \"@type\": \"Question\",\n   \"name\": \"Do I need an ECA for Express Entry education points?\",\n   \"acceptedAnswer\": {\n    \"@type\": \"Answer\",\n    \"text\": \"Yes, all foreign credentials must be assessed by an IRCC-designated ECA organisation such as WES, ICAS, or IQAS. Canadian credentials do not require an ECA.\"\n   }\n  },\n  {\n   \"@type\": \"Question\",\n   \"name\": \"What is the maximum CRS score for education?\",\n   \"acceptedAnswer\": {\n    \"@type\": \"Answer\",\n    \"text\": \"The maximum core CRS education score is 150 points (PhD, without spouse). Adding the Canadian credential bonus (30 pts) and skill transferability bonus (50 pts), education-related factors can contribute up to 230 CRS points in total.\"\n   }\n  },\n  {\n   \"@type\": \"Question\",\n   \"name\": \"How does a 3-year Indian bachelor's degree count for CRS?\",\n   \"acceptedAnswer\": {\n    \"@type\": \"Answer\",\n    \"text\": \"A 3-year bachelor's degree from India is typically assessed by WES as equivalent to a Canadian bachelor's degree, earning 120 CRS points. You must submit an ECA from a designated organisation.\"\n   }\n  },\n  {\n   \"@type\": \"Question\",\n   \"name\": \"Can I increase my CRS education points after submitting my profile?\",\n   \"acceptedAnswer\": {\n    \"@type\": \"Answer\",\n    \"text\": \"Yes. You can update your Express Entry profile if you complete a new educational credential after submission. A new Canadian post-graduate diploma immediately adds to your CRS score with updated ECA or official transcript.\"\n   }\n  }\n ]\n}" },
      { type: "application/ld+json", children: "{\n \"@context\": \"https://schema.org\",\n \"@type\": \"WebSite\",\n \"name\": \"CRS Calculator\",\n \"url\": \"https://crscalculator.site/\",\n \"potentialAction\": {\n  \"@type\": \"SearchAction\",\n  \"target\": \"/?q={search_term_string}\",\n  \"query-input\": \"required name=search_term_string\"\n }\n}" }
    ],
  }),
  component: Page,
});

function Page() {
  return (
    <>
      <StaticPage html={pageHtml} js={pageJs} externalScripts={[]} />
      <RelatedGuides path="/blog/crs-score-education" />
    </>
  );
}
