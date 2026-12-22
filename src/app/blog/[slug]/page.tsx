import React from "react";
import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { FiArrowLeft, FiCalendar, FiClock, FiTag } from "react-icons/fi";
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
      images: ["/avatar-v3.jpg"],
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
    <div className="min-h-screen bg-[#0B0F14] text-[#E6EDF3] flex flex-col font-sans">
      <Navbar />
      <main className="flex-1 py-12 sm:py-16">
        <article className="mx-auto w-full px-8 sm:px-10 lg:px-14">
          <Link
            href="/blog"
            className="inline-flex items-center gap-1.5 text-xs font-mono text-[#9AA7B5] hover:text-[#7DD3FC] transition-colors mb-8"
          >
            <FiArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Back to Blog</span>
          </Link>

          <header className="space-y-4 pb-8 mb-8 border-b border-[#223042]" data-reveal>
            <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-xs font-mono text-[#9AA7B5]">
              <span className="inline-flex items-center gap-1.5 text-[#BAE6FD]">
                <FiCalendar className="h-3.5 w-3.5" aria-hidden="true" />
                <time dateTime={post.date}>{formatBlogDate(post.date)}</time>
              </span>

              {showUpdated && post.updated && (
                <span>
                  Updated <time dateTime={post.updated}>{formatBlogDate(post.updated)}</time>
                </span>
              )}

              <span className="inline-flex items-center gap-1.5">
                <FiClock className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{post.readingTimeMinutes} min read</span>
              </span>
            </div>

            <h1 className="text-2xl sm:text-4xl font-bold tracking-tight text-[#F3F7FB] leading-tight">
              {post.title}
            </h1>

            <p className="text-base text-[#C2CEDA] leading-relaxed">{post.summary}</p>

            <div className="flex flex-wrap items-center gap-2 pt-1">
              <FiTag className="h-3.5 w-3.5 text-[#9AA7B5]" aria-hidden="true" />
              {post.tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-md px-2.5 py-0.5 font-mono text-[11px] font-medium border border-[#7DD3FC]/30 bg-[#7DD3FC]/10 text-[#BAE6FD]"
                >
                  #{tag}
                </span>
              ))}
            </div>
          </header>

          <div
            className="blog-prose"
            data-reveal
            style={{ "--reveal-delay": "80ms" } as React.CSSProperties}
            dangerouslySetInnerHTML={{ __html: post.contentHtml }}
          />

          <div className="mt-12 pt-8 border-t border-[#223042]">
            <Link
              href="/blog"
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-[#7DD3FC]/40 bg-[#7DD3FC]/10 hover:bg-[#7DD3FC]/16 text-sm font-mono font-medium text-[#BAE6FD] hover:text-[#F3F7FB] hover:border-[#7DD3FC] transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_4px_14px_rgba(125,211,252,0.2)] active:scale-95"
            >
              <FiArrowLeft className="h-4 w-4" aria-hidden="true" />
              <span>Back to all posts</span>
            </Link>
          </div>
        </article>
      </main>
      <Footer />
    </div>
  );
}
