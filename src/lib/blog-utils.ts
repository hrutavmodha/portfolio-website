export interface BlogFrontmatter {
  title: string;
  date: string;
  updated?: string;
  summary: string;
  tags: string[];
  draft: boolean;
}

export interface BlogPostMeta extends BlogFrontmatter {
  slug: string;
  readingTimeMinutes: number;
}

const SLUG_PATTERN = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
const ISO_DATE_PATTERN = /^(\d{4})-(\d{2})-(\d{2})$/;
const MAX_BLOG_TAGS = 4;

const BLOG_DATE_FORMATTER = new Intl.DateTimeFormat("en-US", {
  month: "long",
  day: "numeric",
  year: "numeric",
  timeZone: "UTC",
});

export function isValidSlug(slug: string): boolean {
  return SLUG_PATTERN.test(slug);
}

export function isValidIsoDate(value: string): boolean {
  const match = ISO_DATE_PATTERN.exec(value);
  if (!match) {
    return false;
  }

  const year = Number(match[1]);
  const month = Number(match[2]);
  const day = Number(match[3]);
  if (month < 1 || month > 12 || day < 1 || day > 31) {
    return false;
  }

  const parsed = new Date(Date.UTC(year, month - 1, day));
  return (
    parsed.getUTCFullYear() === year &&
    parsed.getUTCMonth() === month - 1 &&
    parsed.getUTCDate() === day
  );
}

export function formatBlogDate(isoDate: string): string {
  if (!isValidIsoDate(isoDate)) {
    throw new Error(`Invalid ISO date for blog post: "${isoDate}"`);
  }
  return BLOG_DATE_FORMATTER.format(new Date(`${isoDate}T00:00:00Z`));
}

import readingTime from "reading-time";

export function estimateReadingTime(markdownContent: string): number {
  const trimmed = markdownContent.trim();
  if (!trimmed) {
    return 1;
  }

  return Math.max(1, Math.ceil(readingTime(trimmed).minutes));
}

export function shouldIncludePost(post: Pick<BlogPostMeta, "draft">): boolean {
  if (!post.draft) {
    return true;
  }

  return process.env.NODE_ENV !== "production";
}

function normalizeDateField(value: unknown, fieldName: string, slug: string): string {
  if (value instanceof Date && !Number.isNaN(value.getTime())) {
    const iso = value.toISOString().slice(0, 10);
    if (isValidIsoDate(iso)) {
      return iso;
    }
  }

  if (typeof value === "string" && isValidIsoDate(value.trim())) {
    return value.trim();
  }

  throw new Error(`Blog post "${slug}" has invalid "${fieldName}" (expected YYYY-MM-DD).`);
}

export function parseFrontmatter(
  raw: Record<string, unknown>,
  slug: string
): BlogFrontmatter {
  if (!isValidSlug(slug)) {
    throw new Error(`Invalid blog post slug: "${slug}"`);
  }

  const title = typeof raw.title === "string" ? raw.title.trim() : "";
  if (!title) {
    throw new Error(`Blog post "${slug}" is missing required string field "title".`);
  }

  const date = normalizeDateField(raw.date, "date", slug);

  let updated: string | undefined;
  if (raw.updated !== undefined && raw.updated !== null && raw.updated !== "") {
    updated = normalizeDateField(raw.updated, "updated", slug);
    if (updated < date) {
      throw new Error(`Blog post "${slug}" has "updated" (${updated}) earlier than "date" (${date}).`);
    }
  }

  const summary = typeof raw.summary === "string" ? raw.summary.trim() : "";
  if (!summary) {
    throw new Error(`Blog post "${slug}" is missing required string field "summary".`);
  }

  if (!Array.isArray(raw.tags) || raw.tags.length === 0) {
    throw new Error(`Blog post "${slug}" must provide a non-empty "tags" array.`);
  }

  if (raw.tags.length > MAX_BLOG_TAGS) {
    throw new Error(
      `Blog post "${slug}" must have at most ${MAX_BLOG_TAGS} tags (got ${raw.tags.length}).`
    );
  }

  const tags = raw.tags.map((tag) => {
    if (typeof tag !== "string" || !tag.trim()) {
      throw new Error(`Blog post "${slug}" contains an invalid tag entry.`);
    }
    return tag.trim().toLowerCase();
  });

  if (raw.draft !== undefined && typeof raw.draft !== "boolean") {
    throw new Error(`Blog post "${slug}" field "draft" must be a boolean when specified.`);
  }

  return {
    title,
    date,
    ...(updated ? { updated } : {}),
    summary,
    tags,
    draft: raw.draft ?? false,
  };
}

export function comparePostsByDateDesc(a: BlogPostMeta, b: BlogPostMeta): number {
  if (a.date !== b.date) {
    return b.date.localeCompare(a.date);
  }
  return a.slug.localeCompare(b.slug);
}
