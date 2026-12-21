import test from "node:test";
import assert from "node:assert/strict";
import { filterBlogPosts } from "../src/lib/blog-search.ts";

const posts = [
  {
    slug: "what-a-benchmark-taught-me-before-driftjs",
    title: "What a JS Framework Benchmark Taught Me Before DriftJS",
    summary: "A keyed benchmark result and the reactive binding map behind DriftJS.",
    tags: ["driftjs", "compilers", "reactivity"],
    date: "2026-12-21",
    formattedDate: "December 21, 2026",
    readingTimeMinutes: 5,
  },
  {
    slug: "backend-notes",
    title: "Backend Notes",
    summary: "Postgres, Redis, and session tracking.",
    tags: ["backend", "redis"],
    date: "2026-12-20",
    formattedDate: "December 20, 2026",
    readingTimeMinutes: 3,
  },
];

test("filterBlogPosts returns all posts for an empty query", () => {
  assert.deepEqual(filterBlogPosts(posts, "   "), posts);
});

test("filterBlogPosts matches title, slug, and tags case-insensitively", () => {
  assert.deepEqual(
    filterBlogPosts(posts, "DRIFTJS").map((post) => post.slug),
    ["what-a-benchmark-taught-me-before-driftjs"]
  );
  assert.deepEqual(
    filterBlogPosts(posts, "redis").map((post) => post.slug),
    ["backend-notes"]
  );
  assert.deepEqual(
    filterBlogPosts(posts, "BENCHMARK").map((post) => post.slug),
    ["what-a-benchmark-taught-me-before-driftjs"]
  );
});

test("filterBlogPosts requires every search term to match", () => {
  assert.deepEqual(
    filterBlogPosts(posts, "driftjs compilers").map((post) => post.slug),
    ["what-a-benchmark-taught-me-before-driftjs"]
  );
  assert.deepEqual(filterBlogPosts(posts, "driftjs redis"), []);
});
