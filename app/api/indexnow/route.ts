import { timingSafeEqual } from "node:crypto";
import { configuredIndexNowKey, indexNowKeyLocation } from "@/lib/seo/indexnow";
import { canonicalHost } from "@/lib/seo/url";

const INDEXNOW_ENDPOINT = "https://api.indexnow.org/indexnow";
const MAX_URLS_PER_SUBMISSION = 10_000;

function json(body: unknown, status: number): Response {
  return Response.json(body, {
    status,
    headers: {
      "Cache-Control": "no-store",
      "X-Robots-Tag": "noindex",
    },
  });
}

function bearerMatches(header: string | null, secret: string): boolean {
  if (!header || header.length > 512) return false;
  const expected = `Bearer ${secret}`;
  const actualBuffer = Buffer.from(header);
  const expectedBuffer = Buffer.from(expected);
  return actualBuffer.length === expectedBuffer.length && timingSafeEqual(actualBuffer, expectedBuffer);
}

function canonicalSiteUrl(value: unknown): string | null {
  if (typeof value !== "string" || value.length > 2048) return null;
  try {
    const url = new URL(value);
    if (url.protocol !== "https:" || url.host !== canonicalHost() || url.hash) return null;
    return url.toString();
  } catch {
    return null;
  }
}

export async function POST(request: Request) {
  const key = configuredIndexNowKey();
  const submissionSecret = process.env.INDEXNOW_SUBMISSION_SECRET?.trim();
  if (!key || !submissionSecret) {
    return json({ ok: false, error: "IndexNow is not configured." }, 503);
  }

  if (!bearerMatches(request.headers.get("authorization"), submissionSecret)) {
    return json({ ok: false, error: "Unauthorized." }, 401);
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return json({ ok: false, error: "Request body must be valid JSON." }, 400);
  }

  const rawUrls = typeof body === "object" && body !== null && "urls" in body ? (body as { urls?: unknown }).urls : null;
  if (!Array.isArray(rawUrls) || rawUrls.length === 0 || rawUrls.length > MAX_URLS_PER_SUBMISSION) {
    return json({ ok: false, error: `Provide between 1 and ${MAX_URLS_PER_SUBMISSION} URLs in the urls array.` }, 400);
  }

  const urls = [...new Set(rawUrls.map(canonicalSiteUrl))];
  if (urls.some((url) => url === null)) {
    return json({ ok: false, error: "Every URL must be an absolute HTTPS URL on the canonical production host, without a fragment." }, 400);
  }

  const urlList = urls as string[];
  const payload = {
    host: canonicalHost(),
    key,
    keyLocation: indexNowKeyLocation(),
    urlList,
  };

  if (typeof body === "object" && body !== null && (body as { dryRun?: unknown }).dryRun === true) {
    return json({ ok: true, dryRun: true, accepted: urlList.length }, 200);
  }

  let upstream: globalThis.Response;
  try {
    upstream = await fetch(INDEXNOW_ENDPOINT, {
      method: "POST",
      headers: { "Content-Type": "application/json; charset=utf-8" },
      body: JSON.stringify(payload),
      cache: "no-store",
    });
  } catch {
    return json({ ok: false, error: "IndexNow upstream could not be reached." }, 502);
  }

  if (!upstream.ok) {
    return json({ ok: false, error: "IndexNow upstream rejected the submission.", upstreamStatus: upstream.status }, 502);
  }

  return json({ ok: true, submitted: urlList.length, upstreamStatus: upstream.status }, 200);
}
