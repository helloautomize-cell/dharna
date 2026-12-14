import type { MetadataRoute } from "next";
import { posts } from "@/lib/blog";
import { answers } from "@/lib/answers";
import { guides } from "@/lib/guides";
import { legalDocs } from "@/lib/legal";
import { isoDate, STATIC_CONTENT_REVIEWED } from "@/lib/seo/dates";
import { SITE_URL } from "@/lib/seo/url";
import { site } from "@/lib/site-config";
import { videoEmbedUrl, videoForGuide, videoThumbnailUrl, type GuideVideo } from "@/lib/videos";

export const dynamic = "force-static";

type ChangeFrequency = NonNullable<MetadataRoute.Sitemap[number]["changeFrequency"]>;

type SitemapEntryInput = {
  path: string;
  lastModified: string;
  changeFrequency: ChangeFrequency;
  priority: number;
  images?: string[];
  videos?: MetadataRoute.Sitemap[number]["videos"];
};

const latestGuideReview = guides.map((guide) => isoDate(guide.reviewed)).sort().at(-1) ?? STATIC_CONTENT_REVIEWED;
const latestAnswerReview = answers.map((answer) => answer.updated ?? answer.published).sort().at(-1) ?? STATIC_CONTENT_REVIEWED;

function absoluteImage(path: string): string {
  return `${SITE_URL}${path}`;
}

function entry({ path, lastModified, changeFrequency, priority, images = [], videos = [] }: SitemapEntryInput): MetadataRoute.Sitemap[number] {
  return {
    url: `${SITE_URL}${path}`,
    lastModified,
    changeFrequency,
    priority,
    ...(images.length ? { images: images.map(absoluteImage) } : {}),
    ...(videos.length ? { videos } : {}),
  };
}

function videoSitemapEntry(video: GuideVideo): NonNullable<MetadataRoute.Sitemap[number]["videos"]>[number] {
  return {
    title: video.youtubeTitle,
    thumbnail_loc: videoThumbnailUrl(video),
    description: video.summary,
    player_loc: videoEmbedUrl(video),
    duration: video.durationSeconds,
    publication_date: video.uploadDate,
    family_friendly: "yes",
    requires_subscription: "no",
    live: "no",
  };
}

const homeImages = [
  "/images/dr-portrait-coat.jpg",
  "/images/clinic-entrance.jpg",
  "/images/robotic-console-1.jpg",
  "/images/surgery-robotic-team.jpg",
];

const aboutImages = [
  "/images/dr-corridor-full.jpg",
  "/images/robotic-console-1.jpg",
  "/images/surgery-robotic-team.jpg",
  "/images/robotic-console-open.jpg",
  "/images/teaching-venkateshwar.jpg",
  "/images/panel-discussion.jpg",
];

const firstVisitImages = [
  "/images/clinic-waiting.jpg",
  "/images/clinic-reception-desk.jpg",
  "/images/clinic-consult-room.jpg",
  "/images/clinic-exam-room.jpg",
  "/images/dr-portrait-desk.jpg",
];

const contactImages = [
  "/images/clinic-entrance.jpg",
  "/images/clinic-signboard.jpg",
  "/images/mall-corridor.jpg",
  "/images/clinic-waiting.jpg",
  "/images/clinic-consult-room.jpg",
  "/images/clinic-exam-room.jpg",
];

function legalPriority(slug: string): number {
  if (slug === "/editorial-policy/" || slug === "/patient-rights/") return 0.4;
  return 0.2;
}

export default function sitemap(): MetadataRoute.Sitemap {
  const realPosts = posts.filter((post) => !post.draft && post.slug !== "example-post-blueprint");

  return [
    entry({
      path: "/",
      lastModified: STATIC_CONTENT_REVIEWED,
      changeFrequency: "monthly",
      priority: 1,
      images: homeImages,
    }),
    entry({
      path: "/services/",
      lastModified: latestGuideReview,
      changeFrequency: "monthly",
      priority: 0.9,
    }),
    entry({
      path: "/about-us/",
      lastModified: STATIC_CONTENT_REVIEWED,
      changeFrequency: "monthly",
      priority: 0.8,
      images: aboutImages,
    }),
    entry({
      path: "/first-visit/",
      lastModified: STATIC_CONTENT_REVIEWED,
      changeFrequency: "monthly",
      priority: 0.8,
      images: firstVisitImages,
    }),
    entry({
      path: "/contact/",
      lastModified: STATIC_CONTENT_REVIEWED,
      changeFrequency: "weekly",
      priority: 0.8,
      images: contactImages,
    }),
    entry({
      path: "/faq/",
      lastModified: latestGuideReview,
      changeFrequency: "monthly",
      priority: 0.7,
    }),
    entry({
      path: "/blog/",
      lastModified: STATIC_CONTENT_REVIEWED,
      changeFrequency: "weekly",
      priority: realPosts.length ? 0.6 : 0.3,
    }),
    entry({
      path: "/answers/",
      lastModified: latestAnswerReview,
      changeFrequency: "weekly",
      priority: 0.8,
    }),
    ...answers.map((answer) =>
      entry({
        path: `/answers/${answer.slug}/`,
        lastModified: answer.updated ?? answer.published,
        changeFrequency: "monthly",
        priority: 0.8,
      }),
    ),
    ...guides.map((guide) => {
      const video = videoForGuide(guide.slug);
      return entry({
        path: guide.slug,
        lastModified: isoDate(guide.reviewed),
        changeFrequency: "yearly",
        priority: 0.9,
        images: guide.hero.photo ? [guide.hero.photo.src] : [],
        videos: video ? [videoSitemapEntry(video)] : [],
      });
    }),
    ...realPosts.map((post) =>
      entry({
        path: `/blog/${post.slug}/`,
        lastModified: post.updated ?? post.published,
        changeFrequency: "monthly",
        priority: 0.7,
      }),
    ),
    ...legalDocs.map((doc) =>
      entry({
        path: doc.slug,
        lastModified: site.legalLastUpdated,
        changeFrequency: "yearly",
        priority: legalPriority(doc.slug),
      }),
    ),
  ];
}
