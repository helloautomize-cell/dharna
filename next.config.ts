import type { NextConfig } from "next";
import { SITE_URL } from "./lib/seo/url";

const isExport = process.env.PREVIEW_EXPORT === "1";
const canonicalHost = new URL(SITE_URL).host;
const alternateHost = canonicalHost.startsWith("www.") ? canonicalHost.slice(4) : `www.${canonicalHost}`;

const canonicalHostRedirects = [
  {
    source: "/",
    has: [{ type: "host" as const, value: "(?<host>.+\.vercel\.app)" }],
    destination: SITE_URL,
    permanent: true,
  },
  {
    source: "/:path(.+\.[A-Za-z0-9]+)",
    has: [{ type: "host" as const, value: "(?<host>.+\.vercel\.app)" }],
    destination: `${SITE_URL}/:path`,
    permanent: true,
  },
  {
    source: "/:path+",
    has: [{ type: "host" as const, value: "(?<host>.+\.vercel\.app)" }],
    destination: `${SITE_URL}/:path+/`,
    permanent: true,
  },
  {
    source: "/",
    has: [{ type: "host" as const, value: alternateHost }],
    destination: SITE_URL,
    permanent: true,
  },
  {
    source: "/:path(.+\.[A-Za-z0-9]+)",
    has: [{ type: "host" as const, value: alternateHost }],
    destination: `${SITE_URL}/:path`,
    permanent: true,
  },
  {
    source: "/:path+",
    has: [{ type: "host" as const, value: alternateHost }],
    destination: `${SITE_URL}/:path+/`,
    permanent: true,
  },
];

const legacyRedirects = [
  { source: "/anything-carousel", destination: "/", permanent: true },
  { source: "/11994-2", destination: "/", permanent: true },
  { source: "/gallery", destination: "/about-us/", permanent: true },
  { source: "/services/best-fertility-specialist-in-dwarka-dr-dharna-gupta", destination: "/services/infertility-treatment-in-delhi/", permanent: true },
  { source: "/services/best-infertility-specialist-in-dwarka-delhi", destination: "/services/infertility-treatment-in-delhi/", permanent: true },
  { source: "/services/best-gynaecologist-in-delhi", destination: "/about-us/", permanent: true },
  { source: "/services/gynaecologist-obstetrician-venkateshwar-hospital-delhi", destination: "/contact/", permanent: true },
  { source: "/blog/womens-health-tips-by-dr-dharna-gupta-trusted-gynecologist-in-new-delhi", destination: "/blog/", permanent: true },
  { source: "/blog/how-to-choose-the-right-gynecologist-a-comprehensive-guide-by-dr-dharna-gupta", destination: "/first-visit/", permanent: true },
  { source: "/blog/your-pregnancy-roadmap-a-week-by-week-guide-by-dr-dharna-gupta", destination: "/services/antenatal-checkup-care/", permanent: true },
  { source: "/blog/expert-guide-laparoscopic-surgery-cost-in-dwarka-delhi", destination: "/services/laparoscopic-surgery-delhi/", permanent: true },
  { source: "/blog/preconception-are-for-indian-couples", destination: "/services/preconceptional-counselling/", permanent: true },
  { source: "/blog/things-to-know-before-having-laparoscopic-surgery", destination: "/services/laparoscopic-surgery-delhi/", permanent: true },
  { source: "/blog/infertility-treatment-options-for-women-in-dwarka-delhi", destination: "/services/infertility-treatment-in-delhi/", permanent: true },
  { source: "/blog/10-health-topics-women-gynecologist", destination: "/services/womens-health-specialist-in-dwarka-delhi/", permanent: true },
  { source: "/blog/how-to-select-best-gynecologist-hospital-delhi", destination: "/contact/", permanent: true },
  { source: "/blog/ovarian-cysts-causes-symptoms-treatment-best-gynecologist", destination: "/services/womens-health-specialist-in-dwarka-delhi/", permanent: true },
  { source: "/blog/postnatal-recovery-care", destination: "/services/postnatal-care/", permanent: true },
  { source: "/blog/best-gynaecologist-in-dwarka-delhi", destination: "/about-us/", permanent: true },
  { source: "/blog/laparoscopic-gynecological-surgery-in-delhi", destination: "/services/laparoscopic-surgery-delhi/", permanent: true },
  { source: "/blog/why-are-my-periods-late-common-reasons-other-than-pregnancy", destination: "/services/pcos-management/", permanent: true },
  { source: "/blog/category/:slug", destination: "/blog/", permanent: true },
  { source: "/blog/tag/:slug", destination: "/blog/", permanent: true },
  { source: "/blog/author/:slug", destination: "/blog/", permanent: true },
  { source: "/service-categories/:slug", destination: "/", permanent: true },
  { source: "/testimonial-categories/:slug", destination: "/about-us/", permanent: true },
  { source: "/testimonial/:slug", destination: "/about-us/", permanent: true },
];

const nextConfig: NextConfig = {
  trailingSlash: true,
  poweredByHeader: false,
  productionBrowserSourceMaps: false,
  ...(isExport ? { output: "export" as const, assetPrefix: "." } : {}),
  ...(!isExport
    ? {
        async redirects() {
          return [...canonicalHostRedirects, ...legacyRedirects];
        },
        async rewrites() {
          const markdown = [
            { source: "/services/:slug\\.md", destination: "/md/services/:slug" },
            { source: "/services\\.md", destination: "/md/pages/services" },
            { source: "/first-visit\\.md", destination: "/md/pages/first-visit" },
            { source: "/contact\\.md", destination: "/md/pages/contact" },
            { source: "/faq\\.md", destination: "/md/pages/faq" },
          ];
          const gone = [
            "/wp-content/:path*",
            "/wp-includes/:path*",
            "/wp-admin/:path*",
            "/wp-json",
            "/wp-json/:path*",
            "/xmlrpc.php",
            "/wp-login.php",
            "/wp-cron.php",
            "/feed",
            "/:path*/feed",
          ];
          return {
            beforeFiles: [...markdown, ...gone.map((source) => ({ source, destination: "/api/gone" }))],
          };
        },
        async headers() {
          return [
            {
              source: "/:path*",
              headers: [
                { key: "X-Content-Type-Options", value: "nosniff" },
                { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
                { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
                { key: "X-Frame-Options", value: "SAMEORIGIN" },
              ],
            },
          ];
        },
      }
    : {}),
  images: {
    formats: ["image/avif", "image/webp"],
    unoptimized: isExport,
  },
};

export default nextConfig;
