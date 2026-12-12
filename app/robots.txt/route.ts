import { SITE_URL } from "@/lib/seo/url";

export const dynamic = "force-static";

const disallowed = ["/api/", "/blog/example-post-blueprint/", "/md/"];

const crawlerGroups: { label: string; agents: string[] }[] = [
  {
    label: "Google Search, Google AI training control and Google user-triggered fetchers",
    agents: ["Googlebot", "Google-Extended", "Google-InspectionTool", "GoogleOther"],
  },
  {
    label: "Microsoft Bing search and AI answers",
    agents: ["Bingbot", "BingPreview"],
  },
  {
    label: "Apple search and Apple intelligence crawling controls",
    agents: ["Applebot", "Applebot-Extended"],
  },
  {
    label: "OpenAI training, search and user-triggered retrieval",
    agents: ["GPTBot", "OAI-SearchBot", "ChatGPT-User"],
  },
  {
    label: "Anthropic Claude training, search and user-triggered retrieval",
    agents: ["ClaudeBot", "Claude-SearchBot", "Claude-User", "anthropic-ai"],
  },
  {
    label: "Perplexity search and user-triggered retrieval",
    agents: ["PerplexityBot", "Perplexity-User"],
  },
  {
    label: "Meta AI retrieval",
    agents: ["Meta-ExternalAgent", "Meta-ExternalFetcher"],
  },
  {
    label: "Amazon Alexa and Amazon AI retrieval",
    agents: ["Amazonbot"],
  },
  {
    label: "Common Crawl research corpus",
    agents: ["CCBot"],
  },
  {
    label: "DuckDuckGo search and AI-assisted answers",
    agents: ["DuckDuckBot", "DuckAssistBot"],
  },
];

function rulesFor(agents: string[]): string {
  return [
    ...agents.map((agent) => `User-agent: ${agent}`),
    "Allow: /",
    ...disallowed.map((path) => `Disallow: ${path}`),
  ].join("\n");
}

export function robotsTxt(): string {
  const groups = crawlerGroups.map(({ label, agents }) => `# ${label}\n${rulesFor(agents)}`);
  return `# robots.txt for drdharnagupta.com
# Machine-readable site guide: ${SITE_URL}/llms.txt
# Full plain-text knowledge base: ${SITE_URL}/llms-full.txt
# The internal /md/ namespace is not a crawl target. Public markdown alternates use clean .md URLs.

${groups.join("\n\n")}

# All other well-behaved crawlers
User-agent: *
Allow: /
${disallowed.map((path) => `Disallow: ${path}`).join("\n")}

Sitemap: ${SITE_URL}/sitemap.xml
`;
}

export function GET() {
  return new Response(robotsTxt(), {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=3600, stale-while-revalidate=86400",
    },
  });
}
