/**
 * Injects the server-rendered app into dist/index.html so the page paints
 * before any JavaScript runs (faster LCP, better SEO and link previews).
 */
import { readFile, writeFile, rm } from "node:fs/promises";
import { fileURLToPath, pathToFileURL } from "node:url";

const root = new URL("..", import.meta.url);
const p = (rel) => fileURLToPath(new URL(rel, root));

const { render } = await import(pathToFileURL(p("dist-ssr/entry-server.js")).href);
const html = await readFile(p("dist/index.html"), "utf8");

if (!html.includes("<!--app-html-->")) throw new Error("Placeholder <!--app-html--> not found in dist/index.html");

await writeFile(p("dist/index.html"), html.replace("<!--app-html-->", render()));
await rm(p("dist-ssr"), { recursive: true, force: true });
console.log("Prerendered dist/index.html");
