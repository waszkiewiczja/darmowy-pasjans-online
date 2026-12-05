import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";

const landingFile = new URL("../dist/index.html", import.meta.url);
const gameFile = new URL("../dist/graj/index.html", import.meta.url);

test("landing page contains prerendered content and a link to the game", async () => {
  const html = await readFile(landingFile, "utf8");

  assert.match(html, /<div id="root" data-prerendered-path="\/">/);
  assert.match(html, /Czym jest pasjans\?/);
  assert.match(html, /Historia pasjansa/);
  assert.match(html, /href="\/graj\/"/);
});

test("game page has static instructions without a random server-rendered deal", async () => {
  const html = await readFile(gameFile, "utf8");

  assert.match(html, /data-prerendered-path="\/graj"/);
  assert.match(html, /<h1>Pasjans Klondike/);
  assert.match(html, /Jak obsługiwać planszę\?/);
  assert.match(html, /href="\/#zasady"/);
  assert.match(html, /Gra wymaga włączonego JavaScriptu/);
  assert.doesNotMatch(html, /class="tableau-card/);
  assert.doesNotMatch(html, /game-intro/);
  assert.ok(html.indexOf('class="game-loading"') < html.indexOf("<h1>"));
});

function getGraph(html) {
  const match = html.match(
    /<script type="application\/ld\+json">([\s\S]*?)<\/script>/,
  );
  assert.ok(match, "JSON-LD is present in the initial HTML");
  const data = JSON.parse(match[1]);
  assert.equal(data["@context"], "https://schema.org");
  return data["@graph"];
}

for (const [path, file] of [
  ["/", landingFile],
  ["/graj/", gameFile],
]) {
  test(`SEO metadata and a single H1 are present in ${path}`, async () => {
    const html = await readFile(file, "utf8");
    const url = `https://darmowy-pasjans-online.pl${path}`;
    assert.match(html, /<html lang="pl">/);
    assert.equal((html.match(/<h1(?:\s|>)/g) ?? []).length, 1);
    assert.ok(html.includes(`<link rel="canonical" href="${url}"`));
    assert.ok(html.includes(`<meta property="og:url" content="${url}"`));
    assert.match(html, /name="description"\s+content="[^"]+"/);
    assert.match(html, /property="og:image"/);
    assert.match(html, /name="twitter:card" content="summary_large_image"/);
    const graph = getGraph(html);
    assert.equal(graph.find((item) => item["@type"] === "WebPage").url, url);
    assert.equal(
      graph.find((item) => item["@type"] === "WebSite").inLanguage,
      "pl-PL",
    );
    assert.doesNotMatch(html, /noindex/);
  });
}

test("the homepage owns the primary keyword and its FAQ matches visible copy", async () => {
  const html = await readFile(landingFile, "utf8");
  const gameHtml = await readFile(gameFile, "utf8");
  assert.match(html, /<title>Darmowy pasjans online/);
  assert.doesNotMatch(
    gameHtml.match(/<title>(.*?)<\/title>/)[1],
    /darmowy pasjans online/i,
  );
  const questions = getGraph(html).find(
    (item) => item["@type"] === "FAQPage",
  ).mainEntity;
  assert.equal(questions.length, 5);
  for (const question of questions) {
    assert.ok(html.includes(`<h3>${question.name}</h3>`));
    assert.ok(html.includes(`<p>${question.acceptedAnswer.text}</p>`));
  }
  for (const match of html.matchAll(/href="#([^"]+)"/g)) {
    assert.ok(
      html.includes(`id="${match[1]}"`),
      `Anchor target ${match[1]} exists`,
    );
  }
});

test("game schema describes the real free application and breadcrumb", async () => {
  const graph = getGraph(await readFile(gameFile, "utf8"));
  const game = graph.find((item) => item["@type"] === "WebApplication");
  assert.equal(game.offers.price, "0");
  assert.equal(game.applicationCategory, "GameApplication");
  assert.equal(game.isAccessibleForFree, true);
  assert.equal(game.aggregateRating, undefined);
  const breadcrumb = graph.find((item) => item["@type"] === "BreadcrumbList");
  assert.deepEqual(
    breadcrumb.itemListElement.map((item) => item.item),
    [
      "https://darmowy-pasjans-online.pl/",
      "https://darmowy-pasjans-online.pl/graj/",
    ],
  );
});

test("crawl files and the social image are included in the build", async () => {
  const robots = await readFile(
    new URL("../dist/robots.txt", import.meta.url),
    "utf8",
  );
  const sitemap = await readFile(
    new URL("../dist/sitemap.xml", import.meta.url),
    "utf8",
  );
  assert.match(robots, /User-agent: \*/);
  assert.match(robots, /Allow: \//);
  assert.match(
    robots,
    /Sitemap: https:\/\/darmowy-pasjans-online\.pl\/sitemap\.xml/,
  );
  assert.deepEqual(
    [...sitemap.matchAll(/<loc>(.*?)<\/loc>/g)].map((match) => match[1]),
    [
      "https://darmowy-pasjans-online.pl/",
      "https://darmowy-pasjans-online.pl/graj/",
    ],
  );
  const image = await readFile(
    new URL("../dist/social-card.png", import.meta.url),
  );
  assert.equal(image.subarray(1, 4).toString(), "PNG");
  assert.equal(image.readUInt32BE(16), 1200);
  assert.equal(image.readUInt32BE(20), 630);
  await readFile(new URL("../dist/favicon.svg", import.meta.url));
});
