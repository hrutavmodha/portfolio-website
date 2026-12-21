import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import { unified } from "unified";
import remarkParse from "remark-parse";
import remarkGfm from "remark-gfm";
import remarkRehype from "remark-rehype";
import rehypePrettyCode from "rehype-pretty-code";
import rehypeStringify from "rehype-stringify";
import {
  type BlogPostMeta,
  comparePostsByDateDesc,
  estimateReadingTime,
  isValidSlug,
  parseFrontmatter,
  shouldIncludePost,
} from "@/lib/blog-utils";

const BLOG_CONTENT_DIR = path.resolve(process.cwd(), "content");

export interface BlogPost extends BlogPostMeta {
  contentHtml: string;
}

function resolvePostFilePath(slug: string): string {
  if (!isValidSlug(slug)) {
    throw new Error(`Invalid blog post slug: "${slug}"`);
  }

  const filePath = path.resolve(BLOG_CONTENT_DIR, `${slug}.md`);
  if (!filePath.startsWith(`${BLOG_CONTENT_DIR}${path.sep}`)) {
    throw new Error(`Blocked path traversal attempt for slug: "${slug}"`);
  }

  return filePath;
}

function listMarkdownFiles(): string[] {
  if (!fs.existsSync(BLOG_CONTENT_DIR)) {
    return [];
  }

  return fs
    .readdirSync(BLOG_CONTENT_DIR)
    .filter((entry) => entry.endsWith(".md"))
    .sort();
}

function readPostSource(slug: string): { meta: BlogPostMeta; body: string } | null {
  if (!isValidSlug(slug)) {
    return null;
  }

  const filePath = resolvePostFilePath(slug);
  if (!fs.existsSync(filePath)) {
    return null;
  }

  const rawFile = fs.readFileSync(filePath, "utf8");
  const { data, content } = matter(rawFile);
  const frontmatter = parseFrontmatter(data as Record<string, unknown>, slug);

  return {
    meta: {
      slug,
      ...frontmatter,
      readingTimeMinutes: estimateReadingTime(content),
    },
    body: content,
  };
}

export async function renderMarkdownToHtml(markdown: string): Promise<string> {
  const processed = await unified()
    .use(remarkParse)
    .use(remarkGfm)
    .use(remarkRehype)
    .use(rehypePrettyCode, {
      theme: "github-dark-default",
      keepBackground: false,
    })
    .use(rehypeStringify)
    .process(markdown);

  return String(processed);
}

export function getPublishedPosts(): BlogPostMeta[] {
  const files = listMarkdownFiles();
  const posts: BlogPostMeta[] = [];

  for (const filename of files) {
    const slug = filename.replace(/\.md$/, "");
    const parsed = readPostSource(slug);
    if (!parsed) {
      continue;
    }

    if (!shouldIncludePost(parsed.meta)) {
      continue;
    }

    posts.push(parsed.meta);
  }

  return posts.sort(comparePostsByDateDesc);
}

export async function getPublishedPostBySlug(slug: string): Promise<BlogPost | null> {
  const parsed = readPostSource(slug);
  if (!parsed || !shouldIncludePost(parsed.meta)) {
    return null;
  }

  const contentHtml = await renderMarkdownToHtml(parsed.body);

  return {
    ...parsed.meta,
    contentHtml,
  };
}
