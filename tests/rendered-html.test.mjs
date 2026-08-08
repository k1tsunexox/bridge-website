import assert from "node:assert/strict";
import { access, readFile } from "node:fs/promises";
import test from "node:test";

async function render() {
  const workerUrl = new URL("../dist/server/index.js", import.meta.url);
  workerUrl.searchParams.set("test", `${process.pid}-${Date.now()}`);
  const { default: worker } = await import(workerUrl.href);

  return worker.fetch(
    new Request("http://localhost/", {
      headers: { accept: "text/html" },
    }),
    {
      ASSETS: {
        fetch: async () => new Response("Not found", { status: 404 }),
      },
    },
    {
      waitUntil() {},
      passThroughOnException() {},
    },
  );
}

test("server-renders the BRIDGE foundation", async () => {
  const response = await render();
  assert.equal(response.status, 200);
  assert.match(response.headers.get("content-type") ?? "", /^text\/html\b/i);

  const html = await response.text();
  assert.match(html, /<title>BRIDGE \| Clinical decision support for breast imaging<\/title>/i);
  assert.match(html, /<header/);
  assert.match(html, /<main[^>]*id="main-content"/);
  assert.match(html, /<h1[^>]*>.*Review mammograms.*clearer.*focused workflow/s);
  assert.match(html, /Request a clinical demo/);
  assert.match(html, /Illustrative interface only/);
  assert.match(html, /should not be used as the sole basis for diagnosis or treatment/);
  assert.doesNotMatch(html, /codex-preview|SkeletonPreview|react-loading-skeleton/);
});

test("removes temporary preview infrastructure", async () => {
  const [page, layout, packageJson] = await Promise.all([
    readFile(new URL("../app/page.tsx", import.meta.url), "utf8"),
    readFile(new URL("../app/layout.tsx", import.meta.url), "utf8"),
    readFile(new URL("../package.json", import.meta.url), "utf8"),
  ]);

  await assert.rejects(access(new URL("../app/_sites-preview", import.meta.url)));
  assert.doesNotMatch(page, /SkeletonPreview|codex-preview/);
  assert.doesNotMatch(layout, /Starter Project|codex-preview/);
  assert.doesNotMatch(packageJson, /react-loading-skeleton/);
});

test("keeps unsupported diagnostic claims out of the primary page copy", async () => {
  const page = await readFile(new URL("../components/sections/hero.tsx", import.meta.url), "utf8");
  assert.doesNotMatch(page, /diagnoses breast cancer|replaces a radiologist|guaranteed accuracy/i);
  assert.match(page, /highlighted regions, structured assessment/i);
});
