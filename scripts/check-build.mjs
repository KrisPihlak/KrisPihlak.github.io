import assert from "node:assert/strict";
import { readFileSync, existsSync } from "node:fs";
import { resolve } from "node:path";
import { runInNewContext } from "node:vm";
import { createServer } from "vite";
import { createSSRApp } from "vue";
import { renderToString } from "@vue/server-renderer";

// Test the actual published paths and linked files, not Vite's development fallback.
for (const path of [
  "index.html",
  "projektid/slotid/index.html",
  "api/credits/approve/index.html",
]) {
  const html = readFileSync(resolve("dist", path), "utf8");
  for (const [, asset] of html.matchAll(
    /(?:src|href)="(\/(?:assets\/[^"?#]+|favicon\.svg|legacy-credit-approval\.js))"/g,
  )) {
    assert.ok(
      existsSync(resolve("dist", asset.slice(1))),
      `Missing asset ${asset} in ${path}`,
    );
  }
}

const script = readFileSync("dist/legacy-credit-approval.js", "utf8");
const key = "a".repeat(64);
for (const search of [
  `?key=${key}`,
  `?key=${key}&next=https%3A%2F%2Fexample.com`,
  "",
]) {
  let destination;
  runInNewContext(script, {
    URL,
    window: {
      location: {
        search,
        replace(value) {
          destination = new URL(value);
        },
      },
    },
  });
  assert.equal(destination.origin, "https://snowbonanza.krismas.dev");
  assert.equal(destination.pathname, "/api/credits/approve");
  assert.equal(destination.search, search);
}
console.log(
  "Production pages, asset references, and legacy approval redirects verified.",
);

// Check what crawlers receive from the built site without executing JavaScript.
const home = readFileSync("dist/index.html", "utf8");
const collection = readFileSync("dist/projektid/slotid/index.html", "utf8");
for (const [html, canonical] of [
  [home, "https://krismas.dev/"],
  [collection, "https://krismas.dev/projektid/slotid/"],
]) {
  assert.ok(html.includes(`rel="canonical" href="${canonical}"`));
  assert.ok(html.includes(`property="og:url" content="${canonical}"`));
  assert.equal(
    (html.match(/<h1\b/g) ?? []).length,
    1,
    "Expected one pre-rendered page heading",
  );
  assert.ok(
    !html.includes('<div id="app"></div>'),
    "Published pages must include their content",
  );
  assert.ok(
    !/(?:src|href)="\/src\//.test(html),
    "Source URLs must not reach production HTML",
  );
  assert.ok(
    !/name="robots"[^>]+noindex/.test(html),
    "Public pages must be indexable",
  );
}
assert.ok(home.includes('id="about"') && home.includes('id="projects"'));
assert.ok(home.includes("Kris Pihlak"));
assert.ok(home.includes('href="mailto:krispihlak56@gmail.com"'));
assert.ok(
  /<fieldset\s+disabled/.test(home),
  "Contact form must wait for JavaScript before accepting input",
);
assert.ok(
  home.includes("<noscript>"),
  "Non-JavaScript visitors need a direct email option",
);
assert.ok(collection.includes("Snowbonanza"));
const profile = JSON.parse(
  home.match(/<script type="application\/ld\+json">([^]*?)<\/script>/)?.[1] ??
    "null",
);
assert.equal(profile?.["@type"], "ProfilePage");
assert.equal(profile.mainEntity["@type"], "Person");
assert.equal(profile.mainEntity.name, "Kris Pihlak");
assert.equal(profile.mainEntity.url, "https://krismas.dev/");
for (const url of profile.mainEntity.sameAs) {
  assert.ok(
    home.includes(`href="${url}"`),
    "Identity links must match the visible profile",
  );
}
assert.deepEqual(profile.mainEntity.sameAs, [
  "https://github.com/KrisPihlak",
  "https://www.linkedin.com/in/kris-pihlak-3096a9249/",
]);
const sitemap = readFileSync("dist/sitemap.xml", "utf8");
assert.deepEqual(
  [...sitemap.matchAll(/<loc>(.*?)<\/loc>/g)].map((match) => match[1]),
  ["https://krismas.dev/", "https://krismas.dev/projektid/slotid/"],
);
const robots = readFileSync("dist/robots.txt", "utf8");
assert.ok(robots.includes("User-agent: *") && robots.includes("Allow: /"));
assert.ok(!robots.includes("Disallow: /"));
assert.ok(robots.includes("Sitemap: https://krismas.dev/sitemap.xml"));
assert.ok(
  readFileSync("dist/api/credits/approve/index.html", "utf8").includes(
    "noindex, nofollow",
  ),
);
console.log(
  "Pre-rendered content, identity metadata, canonical URLs, and indexing files verified.",
);

const server = await createServer({
  server: { middlewareMode: true },
  appType: "custom",
});
try {
  const { default: Portfolio } = await server.ssrLoadModule("/src/App.vue");
  const { default: SlotGames } = await server.ssrLoadModule(
    "/src/components/SlotGames.vue",
  );
  const { games } = await server.ssrLoadModule("/src/data/games.ts");
  const { projects } = await server.ssrLoadModule("/src/data/projects.ts");
  const portfolioHtml = await renderToString(createSSRApp(Portfolio));
  const gamesHtml = await renderToString(createSSRApp(SlotGames));
  assert.ok(
    portfolioHtml.includes('id="contact-name"'),
    "Contact name field must render",
  );
  assert.ok(
    portfolioHtml.includes('id="contact-email"'),
    "Contact reply email field must render",
  );
  assert.ok(
    portfolioHtml.includes('id="contact-message"'),
    "Contact message field must render",
  );
  assert.ok(
    portfolioHtml.includes('href="/projektid/slotid/"'),
    "Portfolio must link to the collection",
  );
  const projectSection = portfolioHtml.match(
    /<section\b[^>]*id="projects"[^>]*>[^]*?<\/section>/,
  )?.[0];
  assert.ok(
    projectSection?.includes('href="https://snowbonanza.krismas.dev"'),
    "Snowbonanza must appear in the main project list",
  );
  for (const project of projects) {
    for (const link of project.links) {
      assert.equal(new URL(link.url, "https://krismas.dev").protocol, "https:");
      assert.ok(
        portfolioHtml.includes(`href="${link.url}"`),
        `Missing project link for ${project.name}`,
      );
    }
  }
  assert.ok(
    gamesHtml.includes('href="/"'),
    "Collection must link back to the portfolio",
  );
  assert.equal(
    new Set(games.map((game) => game.playUrl)).size,
    games.length,
    "Duplicate game links",
  );
  for (const game of games) {
    const url = new URL(game.playUrl);
    assert.equal(url.protocol, "https:");
    assert.ok(
      url.hostname.endsWith(".krismas.dev"),
      "Games must use their final krismas.dev subdomains",
    );
    assert.ok(game.author.trim(), "Every game needs its creator credited");
    assert.ok(
      gamesHtml.includes(`href="${game.playUrl}"`),
      `Missing play link for ${game.name}`,
    );
  }
  console.log(
    "Rendered portfolio navigation, game links, and creator credits verified.",
  );
} finally {
  await server.close();
}

// Test the contact client's HTTP contract without sending any real messages.
const contactServer = await createServer({
  server: { middlewareMode: true },
  appType: "custom",
});
const originalFetch = globalThis.fetch;
try {
  const { sendInquiry, inquiryEndpoint } = await contactServer.ssrLoadModule(
    "/src/services/contact.ts",
  );
  const inquiry = {
    name: "Test visitor",
    email: "visitor@example.test",
    message: "A project inquiry.",
    website: "",
  };
  const expected = structuredClone(inquiry);
  for (const [status, response, result] of [
    [200, { ok: true }, "sent"],
    [400, { error: "invalid" }, "invalid"],
    [429, { error: "limited" }, "limited"],
    [503, { error: "unavailable" }, "unavailable"],
    [200, { unexpected: true }, "unavailable"],
  ]) {
    globalThis.fetch = async (url, options) => {
      assert.equal(url, inquiryEndpoint);
      assert.equal(options.method, "POST");
      assert.equal(options.credentials, "omit");
      assert.equal(options.mode, "cors");
      assert.deepEqual(JSON.parse(options.body), inquiry);
      return Response.json(response, { status });
    };
    assert.equal(await sendInquiry(inquiry), result);
    assert.deepEqual(
      inquiry,
      expected,
      "A failed send must not modify the draft",
    );
  }
  globalThis.fetch = async () => {
    throw new Error("network unavailable");
  };
  assert.equal(await sendInquiry(inquiry), "unavailable");
  console.log(
    "Contact fields and send/failure handling verified without delivering email.",
  );
} finally {
  globalThis.fetch = originalFetch;
  await contactServer.close();
}
