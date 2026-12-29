import assert from "node:assert/strict";
import { access, readFile } from "node:fs/promises";
import test from "node:test";
import worker from "../dist/server/index.js";

const pages = [
  ["/", "Japan 2026"],
  ["/journey/2026-07-27", "Dótonbori"],
  ["/places/fushimi-inari", "Fušimi Inari Taiša"],
  ["/moments/shinkansen", "Šinkansen"],
  ["/editorial-july27", "Z Kyota"],
  ["/editorial-d", "Osaka po setmění"],
];

async function render(path) {
  const response = await worker.fetch(
    new Request(`http://localhost${path}`, { headers: { accept: "text/html" } }),
    { ASSETS: { fetch: async () => new Response("Not found", { status: 404 }) } },
    { waitUntil() {}, passThroughOnException() {} },
  );
  return { response, html: await response.text() };
}

for (const [path, content] of pages) {
  test(`production route ${path} renders its story and references existing assets`, async () => {
    const { response, html } = await render(path);
    assert.equal(response.status, 200);
    assert.match(response.headers.get("content-type") ?? "", /^text\/html\b/i);
    assert.match(html, /<html lang="cs">/);
    assert.ok(html.includes(content), `Missing story content at ${path}`);
    assert.doesNotMatch(html, /Your site is taking shape|Building your site|name="codex-preview"/);

    const assets = new Set(
      [...html.matchAll(/(?:src|href)="(\/[^"\s]+)"/g)]
        .map(([, value]) => new URL(value, "http://localhost").pathname)
        .filter((value) => /\.(?:css|js|webp|jpg|png|webmanifest)$/.test(value)),
    );
    assert.ok(assets.size > 0);
    for (const asset of assets) {
      await access(new URL(`../dist/client${asset}`, import.meta.url));
    }

    if (path === "/editorial-d") {
      assert.match(html, /id="july-26"/);
      assert.match(html, /id="july-27"/);
      assert.match(html, /id="july-28"/);
      assert.match(html, /Otevřít interaktivní mapu/);
      const photos = [...assets].filter((asset) => asset.startsWith("/prototype-d/"));
      assert.equal(photos.length, 28, "The full restored chapter must include its photographs");
    }
  });
}

test("unknown routes return 404 instead of another chapter", async () => {
  const { response } = await render("/missing-chapter");
  assert.equal(response.status, 404);
});

test("restored map data is packaged and contains usable geometry", async () => {
  for (const name of ["prototype-d-fushimi", "prototype-d-kyoto-osaka"]) {
    const data = JSON.parse(await readFile(new URL(`../dist/client/geo/${name}.geojson`, import.meta.url), "utf8"));
    assert.equal(data.type, "FeatureCollection");
    assert.ok(data.features.length > 0);
    for (const feature of data.features) {
      const { type, coordinates } = feature.geometry;
      assert.ok(["Point", "LineString"].includes(type));
      const points = type === "Point" ? [coordinates] : coordinates;
      assert.ok(points.length > 0);
      for (const point of points) {
        assert.ok(point.length >= 2 && point.every(Number.isFinite));
        assert.ok(Math.abs(point[0]) <= 180 && Math.abs(point[1]) <= 90);
      }
    }
  }
});
