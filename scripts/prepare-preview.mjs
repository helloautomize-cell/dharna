import { copyFile, readFile, writeFile } from "node:fs/promises";
import { globSync } from "node:fs";
import { basename } from "node:path";

for (const file of globSync("out/**/index.html")) {
  if (file === "out/index.html" || file.includes("_not-found") || file.includes("404")) continue;
  const segment = file.split("/").slice(-2, -1)[0];
  await copyFile(file, `out/${segment}.html`);
  await fix(`out/${segment}.html`);
}
await fix("out/index.html");

async function fix(html) {
  let source = await readFile(html, "utf8");
  source = source.replaceAll('"/images/', '"./images/').replaceAll("'/images/", "'./images/").replaceAll(" /images/", " ./images/");
  source = source.replaceAll('"/_next/', '"./_next/');
  await writeFile(html, source);
}

for (const file of globSync("out/_next/static/**/*.css")) {
  let css = await readFile(file, "utf8");
  css = css.replaceAll("url(/_next/static/media/", "url(../media/").replaceAll("url(./_next/static/media/", "url(../media/");
  await writeFile(file, css);
}

for (const file of globSync("out/md/services/*")) {
  if (!file.includes(".")) {
    await copyFile(file, `out/services/${basename(file)}.md`);
  }
}
for (const page of ["first-visit", "contact", "faq"]) {
  await copyFile(`out/md/pages/${page}`, `out/${page}.md`);
}
await copyFile("out/md/pages/services", "out/services.md");

console.log("preview ready");
