/** Shared stable fragment IDs for visible questions, categories and schema references. */
export function slugify(value: string): string {
  return value
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 64) || "item";
}

export function shortHash(value: string): string {
  let hash = 5381;
  for (let i = 0; i < value.length; i += 1) hash = ((hash << 5) + hash + value.charCodeAt(i)) >>> 0;
  return hash.toString(36);
}

export function questionAnchor(question: string): string {
  return `q-${slugify(question)}-${shortHash(question)}`;
}

export function categoryAnchor(category: string): string {
  return `cat-${slugify(category)}`;
}
