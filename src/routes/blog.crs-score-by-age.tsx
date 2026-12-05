import { createFileRoute } from "@tanstack/react-router";
import StaticPage from "@/components/StaticPage";
import RelatedGuides from "@/components/RelatedGuides";
import pageHtml from "@/content/blog__crs_score_by_age.html?raw";
import pageJs from "@/content/blog__crs_score_by_age.pagejs.txt?raw";

export const Route = createFileRoute("/blog/crs-score-by-age")({
  head: () => ({
    meta: [
      {
            "title": "CRS Score by Age - Points for Every Age 18 to 45+"
      },
      {
            "name": "description",
            "content": "Age points for every age, with and without a spouse. See what each birthday costs you and the fastest ways to offset age-related CRS point losses."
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
            "content": "CRS Score by Age - Points for Every Age 18 to 45+"
      },
      {
            "property": "og:description",
            "content": "Age points for every age, with and without a spouse. See what each birthday costs you and the fastest ways to offset age-related CRS point losses."
      },
      {
            "property": "og:url",
            "content": "https://crscalculator.site/blog/crs-score-by-age"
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
            "content": "CRS Score by Age - Points for Every Age 18 to 45+"
      },
      {
            "name": "twitter:description",
            "content": "Age points for every age, with and without a spouse. See what each birthday costs you and the fastest ways to offset age-related CRS point losses."
      },
      {
            "name": "twitter:image",
            "content": "https://crscalculator.site/og-image.jpg"
      }
],
    links: [
      {
            "rel": "canonical",
            "href": "https://crscalculator.site/blog/crs-score-by-age"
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
      { type: "application/ld+json", children: "{\"@context\": \"https://schema.org\", \"@type\": \"BreadcrumbList\", \"itemListElement\": [{\"@type\": \"ListItem\", \"position\": 1, \"name\": \"Home\", \"item\": \"https://crscalculator.site/\"}, {\"@type\": \"ListItem\", \"position\": 2, \"name\": \"Blog\", \"item\": \"https://crscalculator.site/blog\"}, {\"@type\": \"ListItem\", \"position\": 3, \"name\": \"CRS Score by Age\", \"item\": \"https://crscalculator.site/blog/crs-score-by-age\"}]}" },
      { type: "application/ld+json", children: "{\n \"@context\": \"https://schema.org\",\n \"@type\": \"Article\",\n \"headline\": \"CRS Score by Age 2026 – How Age Affects Canada Express Entry Points\",\n \"description\": \"How does age affect CRS score for Canada Express Entry? Full 2026 age points table from IRCC. Maximum 110 points at age 18–35, dropping to 0 at age 47+. Includes interactive checker and compensation strategies.\",\n \"url\": \"https://crscalculator.site/blog/crs-score-by-age\",\n \"datePublished\": \"2026-01-01\",\n \"dateModified\": \"2026-04-01\",\n \"author\": {\n  \"@type\": \"Organization\",\n  \"name\": \"CRS Calculator\",\n  \"url\": \"https://crscalculator.site/\"\n },\n \"publisher\": {\n  \"@type\": \"Organization\",\n  \"name\": \"CRS Calculator\",\n  \"url\": \"https://crscalculator.site/\",\n  \"logo\": {\n   \"@type\": \"ImageObject\",\n   \"url\": \"https://crscalculator.site/og-image.jpg\"\n  }\n },\n \"mainEntityOfPage\": {\n  \"@type\": \"WebPage\",\n  \"@id\": \"https://crscalculator.site/blog/crs-score-by-age\"\n },\n \"about\": [\n  {\n   \"@type\": \"Thing\",\n   \"name\": \"CRS score by age\"\n  },\n  {\n   \"@type\": \"Thing\",\n   \"name\": \"Express Entry age points 2026\"\n  },\n  {\n   \"@type\": \"Thing\",\n   \"name\": \"CRS age points table Canada\"\n  },\n  {\n   \"@type\": \"Thing\",\n   \"name\": \"How age affects Express Entry score\"\n  }\n ],\n \"speakable\": {\n  \"@type\": \"SpeakableSpecification\",\n  \"cssSelector\": [\n   \"h1\",\n   \".post-lead\",\n   \".info-box.blue\",\n   \".faq summary\"\n  ]\n }\n}" },
      { type: "application/ld+json", children: "{\n \"@context\": \"https://schema.org\",\n \"@type\": \"FAQPage\",\n \"mainEntity\": [\n  {\n   \"@type\": \"Question\",\n   \"name\": \"How many CRS points do I get for my age?\",\n   \"acceptedAnswer\": {\n    \"@type\": \"Answer\",\n    \"text\": \"Ages 18–35 receive 110 CRS age points without a spouse (100 with spouse). Points decrease from age 36: 105 at 36, 99 at 37, 94 at 38, 88 at 39, 83 at 40, 77 at 41, 72 at 42, 66 at 43, 61 at 44, 55 at 45, 50 at 46, and 0 at age 47+.\"\n   }\n  },\n  {\n   \"@type\": \"Question\",\n   \"name\": \"Can I still immigrate to Canada through Express Entry if I am over 45?\",\n   \"acceptedAnswer\": {\n    \"@type\": \"Answer\",\n    \"text\": \"Yes. Age 45–46 receives 50–55 age points and age 47+ receives 0. Express Entry is still viable through PNP nomination (+600 pts), French-language draws (cutoff 310–370), or category-based draws.\"\n   }\n  },\n  {\n   \"@type\": \"Question\",\n   \"name\": \"What is the best age for Canada Express Entry?\",\n   \"acceptedAnswer\": {\n    \"@type\": \"Answer\",\n    \"text\": \"The best age for Canada Express Entry is 18–35, when you receive the maximum 110 age points. Express Entry is competitive at any age with the right combination of language, education, experience, and provincial nomination.\"\n   }\n  },\n  {\n   \"@type\": \"Question\",\n   \"name\": \"How can I compensate for losing age points after 35?\",\n   \"acceptedAnswer\": {\n    \"@type\": \"Answer\",\n    \"text\": \"The most effective compensators are: PNP nomination (+600 pts), French CLB 7+ for French-language draws (cutoff 310–370), IELTS improvement from CLB 7/8 to CLB 9 (+28–34 pts), and Canadian work experience accumulation.\"\n   }\n  },\n  {\n   \"@type\": \"Question\",\n   \"name\": \"Is there an age limit for Express Entry Canada?\",\n   \"acceptedAnswer\": {\n    \"@type\": \"Answer\",\n    \"text\": \"There is no official age limit for Express Entry. Candidates aged 47 and over receive 0 age points but remain eligible if they meet all other CRS criteria through PNP nominations or French-language draws.\"\n   }\n  },\n  {\n   \"@type\": \"Question\",\n   \"name\": \"Does age affect CRS score differently with a spouse?\",\n   \"acceptedAnswer\": {\n    \"@type\": \"Answer\",\n    \"text\": \"Yes. With an accompanying spouse, maximum age points drop from 110 to 100 for ages 18–35. The reduction pattern is the same but at lower values across all age brackets.\"\n   }\n  },\n  {\n   \"@type\": \"Question\",\n   \"name\": \"Do CRS age points use your age at time of application or ITA?\",\n   \"acceptedAnswer\": {\n    \"@type\": \"Answer\",\n    \"text\": \"CRS age points are calculated based on your age on the date your profile is submitted to the Express Entry pool and recalculated with each draw. If your age changes while in the pool, your CRS score is automatically updated.\"\n   }\n  }\n ]\n}" },
      { type: "application/ld+json", children: "{\n \"@context\": \"https://schema.org\",\n \"@type\": \"WebSite\",\n \"name\": \"CRS Calculator\",\n \"url\": \"https://crscalculator.site/\",\n \"potentialAction\": {\n  \"@type\": \"SearchAction\",\n  \"target\": \"/?q={search_term_string}\",\n  \"query-input\": \"required name=search_term_string\"\n }\n}" }
    ],
  }),
  component: Page,
});

function Page() {
  return (
    <>
      <StaticPage html={pageHtml} js={pageJs} externalScripts={[]} />
      <RelatedGuides path="/blog/crs-score-by-age" />
    </>
  );
}
