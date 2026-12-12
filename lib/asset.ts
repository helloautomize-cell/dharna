export const img = (p: string) => (process.env.NEXT_PUBLIC_ASSET ?? "") + p;

/** Page links. The static preview flattens sub-pages to ./<last-segment>.html next to index.html. */
const PREVIEW = !!process.env.NEXT_PUBLIC_ASSET;
export const route = (p: string) => {
  if (!PREVIEW) return p;
  const [path, hash = ""] = p.split("#");
  if (path === "/" || path === "") return `./index.html${hash ? "#" + hash : ""}`;
  const seg = path.split("/").filter(Boolean).pop();
  return `./${seg}.html${hash ? "#" + hash : ""}`;
};
