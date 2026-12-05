import { readFile, writeFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import { createElement, StrictMode } from "react";
import { renderToString } from "react-dom/server";
import { createServer } from "vite";

const projectRoot = fileURLToPath(new URL("../", import.meta.url));
const pages = [
  { pathname: "/", output: "../dist/index.html" },
  { pathname: "/graj/", output: "../dist/graj/index.html" },
];
const vite = await createServer({
  root: projectRoot,
  server: { middlewareMode: true, hmr: false },
  appType: "custom",
});

try {
  const { default: App } = await vite.ssrLoadModule("/src/App.tsx");
  const { pageSeo } = await vite.ssrLoadModule("/src/seo.ts");
  for (const { pathname, output } of pages) {
    const outputFile = fileURLToPath(new URL(output, import.meta.url));
    const markup = renderToString(
      createElement(StrictMode, null, createElement(App, { pathname })),
    );
    const html = await readFile(outputFile, "utf8");
    const root = '<div id="root"></div>';

    if (!html.includes(root)) {
      throw new Error(`Nie znaleziono pustego elementu root: ${output}.`);
    }
    // The static entry and the React metadata must agree even without JS.
    const metadata = pageSeo[pathname];
    if (
      !html.includes(`<title>${metadata.title}</title>`) ||
      !html.includes(metadata.description)
    ) {
      throw new Error(
        `Metadane HTML nie zgadzają się z src/seo.ts: ${pathname}.`,
      );
    }

    await writeFile(
      outputFile,
      html.replace(
        root,
        `<div id="root" data-prerendered-path="${pathname.replace(/\/+$/, "") || "/"}">${markup}</div>`,
      ),
    );
    console.log(`Wygenerowano HTML: ${pathname}`);
  }
} finally {
  await vite.close();
}
