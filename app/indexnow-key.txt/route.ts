import { configuredIndexNowKey } from "@/lib/seo/indexnow";

export const dynamic = "force-static";

export function GET() {
  const key = configuredIndexNowKey();
  if (!key) {
    return new Response("IndexNow is not configured.\n", {
      status: 404,
      headers: {
        "Content-Type": "text/plain; charset=utf-8",
        "Cache-Control": "no-store",
      },
    });
  }

  return new Response(`${key}\n`, {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "no-store",
    },
  });
}
