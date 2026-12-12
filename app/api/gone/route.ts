// Returns 410 Gone for obsolete WordPress infrastructure URLs. The response is static because it never depends on the request.
export const dynamic = "force-static";

export function GET() {
  return new Response(
    "<!doctype html><meta charset=utf-8><title>Page removed</title><h1>This page has been permanently removed.</h1><p><a href=\"/\">Go to the homepage</a></p>",
    {
      status: 410,
      headers: {
        "Content-Type": "text/html; charset=utf-8",
        "X-Robots-Tag": "noindex",
        "Cache-Control": "public, max-age=86400",
      },
    },
  );
}
