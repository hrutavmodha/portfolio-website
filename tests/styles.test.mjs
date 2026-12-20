import test from "node:test";
import assert from "node:assert/strict";
import {
  DOMAIN_THEMES,
  OPEN_SOURCE_LINK_COLORS,
  PROJECT_THEMES,
  getTechBadgeClass,
} from "../src/lib/styles.ts";
import {
  OPEN_SOURCE,
  PROJECTS,
  TECHNICAL_DOMAINS,
} from "../src/data/projects.ts";

test("getTechBadgeClass matches case-insensitively and trims whitespace", () => {
  assert.equal(getTechBadgeClass("TypeScript"), getTechBadgeClass("  typescript  "));
  assert.equal(getTechBadgeClass("Node.js"), getTechBadgeClass("node.js"));
});

test("getTechBadgeClass does not suffer substring collisions", () => {
  const astClass = getTechBadgeClass("AST");
  const fastApiClass = getTechBadgeClass("FastAPI");
  assert.notEqual(fastApiClass, astClass);
  assert.match(fastApiClass, /amber/);
});

test("getTechBadgeClass falls back safely for unknown and prototype keys", () => {
  const fallback = getTechBadgeClass("SomeUnknownTech");
  assert.match(fallback, /sky/);
  assert.equal(getTechBadgeClass("toString"), fallback);
  assert.equal(getTechBadgeClass("constructor"), fallback);
  assert.equal(getTechBadgeClass("__proto__"), fallback);
});

test("getTechBadgeClass returns consistent classes for project tech stacks", () => {
  assert.match(getTechBadgeClass("Python"), /yellow/);
  assert.match(getTechBadgeClass("Node.js"), /emerald/);
  for (const item of PROJECTS) {
    for (const tech of item.techStack) {
      assert.equal(typeof getTechBadgeClass(tech), "string");
      assert.ok(getTechBadgeClass(tech).length > 0);
    }
  }
});

test("theme maps cover every project, open-source entry, and domain accent", () => {
  for (const project of PROJECTS) {
    assert.ok(Object.hasOwn(PROJECT_THEMES, project.accent), `missing theme for ${project.id}`);
  }
  for (const item of OPEN_SOURCE) {
    assert.ok(
      Object.hasOwn(OPEN_SOURCE_LINK_COLORS, item.accent),
      `missing link color for ${item.repo}`
    );
  }
  for (const domain of TECHNICAL_DOMAINS) {
    assert.ok(Object.hasOwn(DOMAIN_THEMES, domain.accent), `missing theme for ${domain.title}`);
  }
});
