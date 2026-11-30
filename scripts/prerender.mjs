import { readFile, writeFile } from "node:fs/promises";
import { createElement } from "react";
import { renderToString } from "react-dom/server";
import { createServer } from "vite";

const compiler = await createServer({
  server: { middlewareMode: true, hmr: false },
  appType: "custom",
});
try {
  const { default: Portfolio } = await compiler.ssrLoadModule("/src/App.tsx");
  const markup = renderToString(createElement(Portfolio));
  const path = "dist/index.html";
  const html = await readFile(path, "utf8");
  await writeFile(path, html.replace('<div id="root"></div>', () => '<div id="root">' + markup + "</div>"));
} finally {
  await compiler.close();
}
