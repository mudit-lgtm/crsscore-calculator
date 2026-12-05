import { createFileRoute } from "@tanstack/react-router";
import { cutoffShort } from "@/lib/draws";
import StaticPage from "@/components/StaticPage";
import pageHtml from "@/content/what_is_crs_score.html?raw";
import pageJs from "@/content/what_is_crs_score.pagejs.txt?raw";

export const Route = createFileRoute("/what-is-crs-score")({
  head: () => ({
    meta: [
      {
            "title": "What is CRS Score? Express Entry Ranking Explained"
      },
      {
            "name": "description",
            "content": "What a CRS score is, how the 1,200-point grid works, and the score you need in 2026. Plain-English guide with a free calculator to score yourself."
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
            "content": "What is CRS Score? Express Entry Ranking Explained"
      },
      {
            "property": "og:description",
            "content": "What a CRS score is, how the 1,200-point grid works, and the score you need in 2026. Plain-English guide with a free calculator to score yourself."
      },
      {
            "property": "og:url",
            "content": "https://crscalculator.site/what-is-crs-score"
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
            "content": "What is CRS Score? Express Entry Ranking Explained"
      },
      {
            "name": "twitter:description",
            "content": "What a CRS score is, how the 1,200-point grid works, and the score you need in 2026. Plain-English guide with a free calculator to score yourself."
      },
      {
            "name": "twitter:image",
            "content": "https://crscalculator.site/og-image.jpg"
      }
],
    links: [
      {
            "rel": "canonical",
            "href": "https://crscalculator.site/what-is-crs-score"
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
      { type: "application/ld+json", children: "{\"@context\": \"https://schema.org\", \"@type\": \"BreadcrumbList\", \"itemListElement\": [{\"@type\": \"ListItem\", \"position\": 1, \"name\": \"Home\", \"item\": \"https://crscalculator.site/\"}, {\"@type\": \"ListItem\", \"position\": 2, \"name\": \"What is CRS Score? Express Entry Ranking Explained\", \"item\": \"https://crscalculator.site/what-is-crs-score\"}]}" },
      { type: "application/ld+json", children: "{\n \"@context\": \"https://schema.org\",\n \"@type\": \"Article\",\n \"headline\": \"What is CRS Score? Canada Express Entry Comprehensive Ranking System 2026\",\n \"description\": \"What is the CRS score for Canada Express Entry? The Comprehensive Ranking System (CRS) ranks candidates out of 1,200 points across 4 sections. Complete 2026 guide covering all CRS factors, score ranges, and cutoffs.\",\n \"url\": \"https://crscalculator.site/what-is-crs-score\",\n \"datePublished\": \"2026-01-01\",\n \"dateModified\": \"2026-04-01\",\n \"author\": {\n  \"@type\": \"Organization\",\n  \"name\": \"CRS Calculator\",\n  \"url\": \"https://crscalculator.site/\"\n },\n \"publisher\": {\n  \"@type\": \"Organization\",\n  \"name\": \"CRS Calculator\",\n  \"url\": \"https://crscalculator.site/\",\n  \"logo\": {\n   \"@type\": \"ImageObject\",\n   \"url\": \"https://crscalculator.site/og-image.jpg\"\n  }\n },\n \"mainEntityOfPage\": {\n  \"@type\": \"WebPage\",\n  \"@id\": \"https://crscalculator.site/what-is-crs-score\"\n },\n \"about\": [\n  {\n   \"@type\": \"Thing\",\n   \"name\": \"what is CRS score\"\n  },\n  {\n   \"@type\": \"Thing\",\n   \"name\": \"Comprehensive Ranking System Canada\"\n  },\n  {\n   \"@type\": \"Thing\",\n   \"name\": \"CRS score for Express Entry\"\n  },\n  {\n   \"@type\": \"Thing\",\n   \"name\": \"CRS score meaning Canada immigration\"\n  }\n ],\n \"speakable\": {\n  \"@type\": \"SpeakableSpecification\",\n  \"cssSelector\": [\n   \"h1\",\n   \".post-lead\",\n   \".info-box\",\n   \".faq summary\"\n  ]\n }\n}" },
      { type: "application/ld+json", children: "{\n  \"@context\":\"https://schema.org\",\n  \"@type\":\"FAQPage\",\n  \"mainEntity\":[\n    {\n      \"@type\":\"Question\",\n      \"name\":\"What is a CRS score in Canada immigration?\",\n      \"acceptedAnswer\":{\"@type\":\"Answer\",\"text\":\"The CRS score (Comprehensive Ranking System score) is a points-based ranking between 0 and 1,200 assigned by IRCC to every Express Entry candidate. It is calculated across four sections covering age, education, language, Canadian experience, skill transferability, and additional factors like PNP nominations and job offers.\"}\n    },\n    {\n      \"@type\":\"Question\",\n      \"name\":\"What is the maximum CRS score?\",\n      \"acceptedAnswer\":{\"@type\":\"Answer\",\"text\":\"The maximum CRS score is 1,200 points. Section A accounts for up to 500 pts (core human capital), Section B for up to 40 pts (spouse), Section C for up to 100 pts (skill transferability), and Section D for up to 600 pts (PNP, job offer, Canadian education, French, sibling).\"}\n    },\n    {\n      \"@type\":\"Question\",\n      \"name\":\"What CRS score do I need for Canada PR in 2026?\",\n      \"acceptedAnswer\":{\"@type\":\"Answer\",\"text\":\"For all-program draws in 2026, the cutoff has ranged from approximately " + cutoffShort() + ". Category-based draws (healthcare, STEM, trades) cut off at 430\u2013490. French-language draws have cut off at 300\u2013379. With a PNP nomination (+600 pts), any base score is sufficient.\"}\n    },\n    {\n      \"@type\":\"Question\",\n      \"name\":\"What does CRS stand for?\",\n      \"acceptedAnswer\":{\"@type\":\"Answer\",\"text\":\"CRS stands for Comprehensive Ranking System. It is the points-based scoring system used by Immigration, Refugees and Citizenship Canada (IRCC) to rank Express Entry candidates for permanent residence.\"}\n    },\n    {\n      \"@type\":\"Question\",\n      \"name\":\"Can my CRS score change after I submit my profile?\",\n      \"acceptedAnswer\":{\"@type\":\"Answer\",\"text\":\"Yes. Your CRS score updates automatically when you update your Express Entry profile. Improved language scores, a new job offer, PNP nomination, or additional Canadian work experience all change your score immediately.\"}\n    }\n  ]\n}" },
      { type: "application/ld+json", children: "{\n \"@context\": \"https://schema.org\",\n \"@type\": \"DefinedTerm\",\n \"name\": \"CRS Score\",\n \"description\": \"The Comprehensive Ranking System (CRS) score is a points-based number between 0 and 1,200 used by IRCC to rank Express Entry candidates for Canadian permanent residence. It covers core human capital, spouse factors, skill transferability, and additional points including PNP nominations.\",\n \"inDefinedTermSet\": {\n  \"@type\": \"DefinedTermSet\",\n  \"name\": \"Canada Immigration Glossary\",\n  \"url\": \"https://crscalculator.site/\"\n }\n}" },
      { type: "application/ld+json", children: "{\n \"@context\": \"https://schema.org\",\n \"@type\": \"WebSite\",\n \"name\": \"CRS Calculator\",\n \"url\": \"https://crscalculator.site/\",\n \"potentialAction\": {\n  \"@type\": \"SearchAction\",\n  \"target\": \"/?q={search_term_string}\",\n  \"query-input\": \"required name=search_term_string\"\n }\n}" }
    ],
  }),
  component: Page,
});

function Page() {
  return <StaticPage html={pageHtml} js={pageJs} externalScripts={[]} />;
}
