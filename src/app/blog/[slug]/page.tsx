import React from "react";
import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ArrowLeft, Calendar, Clock } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { getPublishedPostBySlug, getPublishedPosts } from "@/lib/blog";
import { formatBlogDate } from "@/lib/blog-utils";

export const dynamicParams = false;

interface BlogPostPageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams(): Array<{ slug: string }> {
  return getPublishedPosts().map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: BlogPostPageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = await getPublishedPostBySlug(slug);

  if (!post) {
    return {
      title: "Post Not Found | Hrutav Modha",
    };
  }

  return {
    title: `${post.title} | Hrutav Modha`,
    description: post.summary,
    openGraph: {
      title: post.title,
      description: post.summary,
      type: "article",
      publishedTime: post.date,
      ...(post.updated ? { modifiedTime: post.updated } : {}),
    },
    twitter: {
      card: "summary",
      title: post.title,
      description: post.summary,
    },
  };
}

export default async function BlogPostPage({ params }: BlogPostPageProps) {
  const { slug } = await params;
  const post = await getPublishedPostBySlug(slug);

  if (!post) {
    notFound();
  }

  const showUpdated = Boolean(post.updated && post.updated !== post.date);

  return (
    <div className="min-h-screen bg-[#000000] text-[#f8fafc] flex flex-col font-sans">
      <Navbar />
      <main className="flex-1 py-12 sm:py-20">
        <article className="mx-auto max-w-2xl px-6">
          <Link
            href="/blog"
            className="inline-flex items-center gap-1.5 text-xs font-mono text-slate-400 hover:text-rose-300 transition-colors mb-8"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Back to Blog</span>
          </Link>

          <header className="space-y-4 pb-8 mb-8 border-b border-[#262626]">
            <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-xs font-mono text-slate-400">
              <span className="inline-flex items-center gap-1.5 text-rose-300">
                <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
                <time dateTime={post.date}>{formatBlogDate(post.date)}</time>
              </span>

              {showUpdated && post.updated && (
                <span>
                  Updated <time dateTime={post.updated}>{formatBlogDate(post.updated)}</time>
                </span>
              )}

              <span className="inline-flex items-center gap-1.5">
                <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{post.readingTimeMinutes} min read</span>
              </span>
            </div>

            <h1 className="text-2xl sm:text-4xl font-bold tracking-tight text-white leading-tight">
              {post.title}
            </h1>

            <p className="text-base text-slate-300 leading-relaxed">{post.summary}</p>

            <div className="flex flex-wrap gap-2 pt-1">
              {post.tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-md px-2.5 py-0.5 font-mono text-[11px] font-medium border border-rose-400/30 bg-rose-500/10 text-rose-300"
                >
                  #{tag}
                </span>
              ))}
            </div>
          </header>

          <div
            className="blog-prose"
            dangerouslySetInnerHTML={{ __html: post.contentHtml }}
          />
        </article>
      </main>
      <Footer />
    </div>
  );
}
