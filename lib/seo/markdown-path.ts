/** Public clean markdown-alternate URL for a trailing-slash page path. */
export function markdownPathFor(path: string): string {
  return `${path.replace(/\/$/, "")}.md`;
}
