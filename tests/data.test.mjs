import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import {
  NAV_LINKS,
  OPEN_SOURCE,
  PERSONAL_INFO,
  PROJECTS,
  TECHNICAL_DOMAINS,
} from "../src/data/projects.ts";

const publicDir = path.resolve(import.meta.dirname, "..", "public");

test("all asset paths referenced in portfolio data exist under public/", () => {
  const assetPaths = [
    PERSONAL_INFO.avatarUrl,
    PERSONAL_INFO.resumeUrl,
    ...PROJECTS.map((project) => project.logoUrl).filter(Boolean),
    ...PROJECTS.map((project) => project.previewImageUrl).filter(Boolean),
  ];

  for (const assetPath of assetPaths) {
    assert.ok(assetPath.startsWith("/"), `asset path must be absolute: ${assetPath}`);
    assert.ok(!assetPath.includes(".."), `asset path must not traverse: ${assetPath}`);
    const fullPath = path.join(publicDir, assetPath);
    assert.ok(fs.existsSync(fullPath), `missing asset file: ${fullPath}`);
  }
});

test("portfolio entries have unique identifiers and valid external URLs", () => {
  assert.equal(new Set(PROJECTS.map((p) => p.id)).size, PROJECTS.length);
  assert.equal(new Set(OPEN_SOURCE.map((o) => o.repo)).size, OPEN_SOURCE.length);
  assert.equal(new Set(TECHNICAL_DOMAINS.map((d) => d.title)).size, TECHNICAL_DOMAINS.length);

  const urls = [
    PERSONAL_INFO.github,
    PERSONAL_INFO.linkedin,
    PERSONAL_INFO.x,
    ...PROJECTS.flatMap((p) => [p.liveUrl, p.githubUrl, p.docsUrl, p.npmUrl].filter(Boolean)),
    ...OPEN_SOURCE.map((o) => o.url),
  ];

  for (const url of urls) {
    const parsed = new URL(url);
    assert.equal(parsed.protocol, "https:", `expected https URL: ${url}`);
  }
});

test("Official JS Framework Benchmark uses sky accent", () => {
  const benchmark = OPEN_SOURCE.find((item) => item.repo === "krausest/js-framework-benchmark");
  assert.ok(benchmark);
  assert.equal(benchmark.accent, "sky");
});

test("nav links point to unique section anchors or internal routes", () => {
  const hrefs = NAV_LINKS.map((link) => link.href);
  assert.equal(new Set(hrefs).size, hrefs.length);
  for (const href of hrefs) {
    assert.match(href, /^(?:\/#[a-z-]+|\/[a-z-]+)$/);
  }
  assert.ok(hrefs.includes("/blog"));
  assert.ok(hrefs.includes("/#contact"));
});
