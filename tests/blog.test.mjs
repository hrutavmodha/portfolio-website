import test from "node:test";
import assert from "node:assert/strict";
import {
  comparePostsByDateDesc,
  estimateReadingTime,
  formatBlogDate,
  isValidIsoDate,
  isValidSlug,
  parseFrontmatter,
  shouldIncludePost,
} from "../src/lib/blog-utils.ts";

test("isValidSlug accepts kebab-case slugs and rejects traversal/invalid chars", () => {
  assert.equal(isValidSlug("sample-post"), true);
  assert.equal(isValidSlug("driftjs-256-vm"), true);
  assert.equal(isValidSlug("../secret"), false);
  assert.equal(isValidSlug("a/b"), false);
  assert.equal(isValidSlug("UpperCase"), false);
  assert.equal(isValidSlug("-leading"), false);
  assert.equal(isValidSlug("trailing-"), false);
  assert.equal(isValidSlug(""), false);
});

test("isValidIsoDate validates real calendar dates strictly", () => {
  assert.equal(isValidIsoDate("2026-12-20"), true);
  assert.equal(isValidIsoDate("2024-02-29"), true);
  assert.equal(isValidIsoDate("2026-02-29"), false);
  assert.equal(isValidIsoDate("2026-02-31"), false);
  assert.equal(isValidIsoDate("2026-13-01"), false);
  assert.equal(isValidIsoDate("20/12/2026"), false);
  assert.equal(isValidIsoDate(""), false);
});

test("formatBlogDate formats ISO dates as Month Date, Year in UTC", () => {
  assert.equal(formatBlogDate("2026-12-20"), "December 20, 2026");
  assert.equal(formatBlogDate("2027-01-05"), "January 5, 2027");
  assert.throws(() => formatBlogDate("2026-02-30"));
});

test("estimateReadingTime returns at least 1 minute and scales with word count", () => {
  assert.equal(estimateReadingTime(""), 1);
  assert.equal(estimateReadingTime("short post"), 1);
  assert.equal(estimateReadingTime(new Array(450).fill("word").join(" ")), 3);
});

test("shouldIncludePost previews drafts locally but excludes them from production builds", () => {
  const originalNodeEnv = process.env.NODE_ENV;

  try {
    process.env.NODE_ENV = "development";
    assert.equal(shouldIncludePost({ draft: true }), true);
    assert.equal(shouldIncludePost({ draft: false }), true);

    process.env.NODE_ENV = "production";
    assert.equal(shouldIncludePost({ draft: true }), false);
    assert.equal(shouldIncludePost({ draft: false }), true);
  } finally {
    if (originalNodeEnv === undefined) {
      delete process.env.NODE_ENV;
    } else {
      process.env.NODE_ENV = originalNodeEnv;
    }
  }
});

test("parseFrontmatter accepts valid fields, Date objects, and normalizes tags", () => {
  const parsed = parseFrontmatter(
    {
      title: "  Sample Post  ",
      date: new Date("2026-12-20T00:00:00Z"),
      updated: "2026-12-21",
      summary: "Short summary.",
      tags: ["Compilers", " DriftJS "],
      draft: false,
    },
    "sample-post"
  );

  assert.deepEqual(parsed, {
    title: "Sample Post",
    date: "2026-12-20",
    updated: "2026-12-21",
    summary: "Short summary.",
    tags: ["compilers", "driftjs"],
    draft: false,
  });
});

test("parseFrontmatter rejects missing, malformed, and inverted dates", () => {
  assert.throws(() =>
    parseFrontmatter(
      { date: "2026-12-20", summary: "ok", tags: ["test"] },
      "sample-post"
    )
  );
  assert.throws(() =>
    parseFrontmatter(
      { title: "ok", date: "2026-12-20", updated: "2026-12-19", summary: "ok", tags: ["test"] },
      "sample-post"
    )
  );
  assert.throws(() =>
    parseFrontmatter(
      { title: "ok", date: "2026-12-20", summary: "ok", tags: [] },
      "sample-post"
    )
  );
  assert.throws(
    () =>
      parseFrontmatter(
        {
          title: "ok",
          date: "2026-12-20",
          summary: "ok",
          tags: ["one", "two", "three", "four", "five"],
        },
        "sample-post"
      ),
    /at most 4 tags/
  );
  assert.deepEqual(
    parseFrontmatter(
      {
        title: "ok",
        date: "2026-12-20",
        summary: "ok",
        tags: ["one", "two", "three", "four"],
      },
      "sample-post"
    ).tags,
    ["one", "two", "three", "four"]
  );
  assert.throws(() =>
    parseFrontmatter(
      { title: "ok", date: "2026-12-20", summary: "ok", tags: ["test"], draft: "yes" },
      "sample-post"
    )
  );
  assert.throws(() =>
    parseFrontmatter(
      { title: "ok", date: "2026-12-20", summary: "ok", tags: ["test"] },
      "../escape"
    )
  );
});

test("comparePostsByDateDesc sorts newest first across year boundaries", () => {
  const posts = [
    { slug: "older", date: "2026-12-31", title: "", summary: "", tags: [], draft: false, readingTimeMinutes: 1 },
    { slug: "b-same", date: "2027-01-02", title: "", summary: "", tags: [], draft: false, readingTimeMinutes: 1 },
    { slug: "a-same", date: "2027-01-02", title: "", summary: "", tags: [], draft: false, readingTimeMinutes: 1 },
  ];

  posts.sort(comparePostsByDateDesc);
  assert.deepEqual(
    posts.map((post) => post.slug),
    ["a-same", "b-same", "older"]
  );
});
