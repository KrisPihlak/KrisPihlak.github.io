import assert from "node:assert/strict";
import { readFileSync, writeFileSync } from "node:fs";
import { createServer } from "vite";
import { createSSRApp } from "vue";
import { renderToString } from "@vue/server-renderer";

const manifest = JSON.parse(readFileSync("dist/.vite/manifest.json", "utf8"));
const pages = [
  ["dist/index.html", "/src/App.vue"],
  ["dist/projektid/slotid/index.html", "/src/components/SlotGames.vue"],
];
const server = await createServer({
  server: { middlewareMode: true },
  appType: "custom",
});

try {
  for (const [file, component] of pages) {
    const { default: Page } = await server.ssrLoadModule(component);
    let content = await renderToString(createSSRApp(Page));
    // Vite's development SSR loader returns source asset URLs. Use the same
    // hashed production assets as the browser bundle so hydration agrees.
    content = content.replace(
      /\b(src|href)="\/(src\/[^"?#]+)"/g,
      (_, attribute, source) => {
        const asset = manifest[source];
        assert.ok(asset?.file, `Missing production asset for ${source}`);
        return `${attribute}="/${asset.file}"`;
      },
    );
    const html = readFileSync(file, "utf8");
    assert.ok(
      html.includes('<div id="app"></div>'),
      `Missing app container in ${file}`,
    );
    writeFileSync(
      file,
      html.replace(
        '<div id="app"></div>',
        () => `<div id="app">${content}</div>`,
      ),
    );
    console.log(`Pre-rendered ${file}`);
  }
} finally {
  await server.close();
}
