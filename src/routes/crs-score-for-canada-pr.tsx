import { createFileRoute } from "@tanstack/react-router";
import { cutoffShort } from "@/lib/draws";
import StaticPage from "@/components/StaticPage";
import pageHtml from "@/content/crs_score_for_canada_pr.html?raw";
import pageJs from "@/content/crs_score_for_canada_pr.pagejs.txt?raw";

export const Route = createFileRoute("/crs-score-for-canada-pr")({
  head: () => ({
    meta: [
      {
            "title": "CRS Score for Canada PR - What You Actually Need"
      },
      {
            "name": "description",
            "content": "The CRS score you need for Canada PR in 2026, by program and category. Compare your score with real cutoffs and see the fastest way to close the gap."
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
            "content": "CRS Score for Canada PR - What You Actually Need"
      },
      {
            "property": "og:description",
            "content": "The CRS score you need for Canada PR in 2026, by program and category. Compare your score with real cutoffs and see the fastest way to close the gap."
      },
      {
            "property": "og:url",
            "content": "https://crscalculator.site/crs-score-for-canada-pr"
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
            "content": "CRS Score for Canada PR - What You Actually Need"
      },
      {
            "name": "twitter:description",
            "content": "The CRS score you need for Canada PR in 2026, by program and category. Compare your score with real cutoffs and see the fastest way to close the gap."
      },
      {
            "name": "twitter:image",
            "content": "https://crscalculator.site/og-image.jpg"
      }
],
    links: [
      {
            "rel": "canonical",
            "href": "https://crscalculator.site/crs-score-for-canada-pr"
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
      { type: "application/ld+json", children: "{\"@context\": \"https://schema.org\", \"@type\": \"BreadcrumbList\", \"itemListElement\": [{\"@type\": \"ListItem\", \"position\": 1, \"name\": \"Home\", \"item\": \"https://crscalculator.site/\"}, {\"@type\": \"ListItem\", \"position\": 2, \"name\": \"CRS Score for Canada PR\", \"item\": \"https://crscalculator.site/crs-score-for-canada-pr\"}]}" },
      { type: "application/ld+json", children: "{\n \"@context\": \"https://schema.org\",\n \"@type\": \"Article\",\n \"headline\": \"CRS Score for Canada PR 2026 – What Minimum CRS Score Do You Need?\",\n \"description\": \"What CRS score do you need for Canada PR? Minimum CRS for Express Entry 2026 by draw type, program and province explained with 2025–2026 cutoff data.\",\n \"url\": \"https://crscalculator.site/crs-score-for-canada-pr\",\n \"datePublished\": \"2026-01-01\",\n \"dateModified\": \"2026-04-01\",\n \"author\": {\n  \"@type\": \"Organization\",\n  \"name\": \"CRS Calculator\",\n  \"url\": \"https://crscalculator.site/\"\n },\n \"publisher\": {\n  \"@type\": \"Organization\",\n  \"name\": \"CRS Calculator\",\n  \"url\": \"https://crscalculator.site/\",\n  \"logo\": {\n   \"@type\": \"ImageObject\",\n   \"url\": \"https://crscalculator.site/og-image.jpg\"\n  }\n },\n \"mainEntityOfPage\": {\n  \"@type\": \"WebPage\",\n  \"@id\": \"https://crscalculator.site/crs-score-for-canada-pr\"\n },\n \"about\": [\n  {\n   \"@type\": \"Thing\",\n   \"name\": \"CRS score for Canada PR\"\n  },\n  {\n   \"@type\": \"Thing\",\n   \"name\": \"minimum CRS score 2026\"\n  },\n  {\n   \"@type\": \"Thing\",\n   \"name\": \"Express Entry CRS cutoff\"\n  },\n  {\n   \"@type\": \"Thing\",\n   \"name\": \"what CRS score is needed for Canada PR\"\n  }\n ],\n \"speakable\": {\n  \"@type\": \"SpeakableSpecification\",\n  \"cssSelector\": [\n   \"h1\",\n   \".post-lead\",\n   \".info-box\",\n   \".faq summary\"\n  ]\n }\n}" },
      { type: "application/ld+json", children: "{\n  \"@context\": \"https://schema.org\",\n  \"@type\": \"FAQPage\",\n  \"mainEntity\": [\n    {\n      \"@type\": \"Question\",\n      \"name\": \"What is the minimum CRS score for Canada PR in 2026?\",\n      \"acceptedAnswer\": { \"@type\": \"Answer\", \"text\": \"There is no fixed minimum. All-program draw cutoffs in 2025\u20132026 ranged from " + cutoffShort() + ". French-language draws can be as low as 300\u2013380. Category draws range from 430 to 490.\" }\n    },\n    {\n      \"@type\": \"Question\",\n      \"name\": \"Is 400 a good CRS score for Canada PR?\",\n      \"acceptedAnswer\": { \"@type\": \"Answer\", \"text\": \"400 is generally not competitive for all-program draws (cutoff ~470\u2013525), but may qualify for French-language draws, category draws, or PNP streams. A PNP nomination adds +600 CRS points, making 400 a total of 1,000 \u2014 well above any draw cutoff.\" }\n    },\n    {\n      \"@type\": \"Question\",\n      \"name\": \"Is 450 CRS score enough for Canada PR?\",\n      \"acceptedAnswer\": { \"@type\": \"Answer\", \"text\": \"450 is below recent all-program draw cutoffs (~470\u2013525) but may qualify for category-based draws (healthcare, trades, agriculture typically 430\u2013475) or a provincial nomination.\" }\n    },\n    {\n      \"@type\": \"Question\",\n      \"name\": \"What is a good CRS score for Canada PR?\",\n      \"acceptedAnswer\": { \"@type\": \"Answer\", \"text\": \"A score above 490 is competitive for most Express Entry draw types. Above 520 is strong for all-program draws. Below 480, targeting a PNP or category-based draw is the recommended strategy.\" }\n    },\n    {\n      \"@type\": \"Question\",\n      \"name\": \"How does a PNP nomination affect CRS score for Canada PR?\",\n      \"acceptedAnswer\": { \"@type\": \"Answer\", \"text\": \"A provincial nomination through an Enhanced PNP stream adds exactly +600 CRS points, virtually guaranteeing an ITA at the next PNP-only draw regardless of your base score.\" }\n    },\n    {\n      \"@type\": \"Question\",\n      \"name\": \"How do I calculate my CRS score for Canada PR?\",\n      \"acceptedAnswer\": { \"@type\": \"Answer\", \"text\": \"Use the free CRS Calculator at crscalculator.site to estimate your score based on age, education, language CLB, work experience, spouse factors and PNP nomination. Verify with the official IRCC tool before creating your Express Entry profile.\" }\n    }\n  ]\n}" },
      { type: "application/ld+json", children: "{\n \"@context\": \"https://schema.org\",\n \"@type\": \"WebSite\",\n \"name\": \"CRS Calculator\",\n \"url\": \"https://crscalculator.site/\",\n \"potentialAction\": {\n  \"@type\": \"SearchAction\",\n  \"target\": \"/?q={search_term_string}\",\n  \"query-input\": \"required name=search_term_string\"\n }\n}" }
    ],
  }),
  component: Page,
});

function Page() {
  return <StaticPage html={pageHtml} js={pageJs} externalScripts={[]} />;
}
