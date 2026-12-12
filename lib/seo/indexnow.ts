import { SITE_URL } from "./url";

const INDEXNOW_KEY_PATTERN = /^[A-Za-z0-9-]{8,128}$/;

export function configuredIndexNowKey(): string | null {
  const key = process.env.INDEXNOW_KEY?.trim();
  return key && INDEXNOW_KEY_PATTERN.test(key) ? key : null;
}

export function indexNowKeyLocation(): string {
  return `${SITE_URL}/indexnow-key.txt`;
}
