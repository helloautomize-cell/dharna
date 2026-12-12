import { site } from "../site-config";

/** Canonical production origin. Set NEXT_PUBLIC_SITE_URL at deployment if the final host differs. */
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL ?? site.url).replace(/\/$/, "");

export function abs(path = "/"): string {
  return `${SITE_URL}${path.startsWith("/") ? path : `/${path}`}`;
}

export function canonicalHost(): string {
  return new URL(SITE_URL).host;
}
