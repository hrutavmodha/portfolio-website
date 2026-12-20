import React from "react";
import Link from "next/link";
import type { Metadata } from "next";
import { ArrowRight, Calendar, Clock } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { getPublishedPosts } from "@/lib/blog";
import { formatBlogDate } from "@/lib/blog-utils";

export const metadata: Metadata = {
  title: "Blog | Hrutav Modha",
  description:
    "Notes and technical write-ups on compilers, web runtimes, backend systems, and engineering projects built from first principles.",
};

export default function BlogPage() {
  const posts = getPublishedPosts();

  return (
    <div className="min-h-screen bg-[#000000] text-[#f8fafc] flex flex-col font-sans">
      <Navbar />
      <main className="flex-1 py-16 sm:py-20">
        <div className="mx-auto max-w-5xl px-6">
          <div className="space-y-2 mb-12">
            <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-white font-mono flex items-center gap-2.5">
              <span className="h-2.5 w-2.5 rounded-full bg-rose-400" aria-hidden="true" />
              <span>Blog</span>
            </h1>
            <p className="text-sm sm:text-base text-slate-300 max-w-2xl">
              Technical notes, stories behind projects, and lessons from building things from first principles.
            </p>
          </div>

          {posts.length === 0 ? (
            <div className="rounded-2xl border border-[#2e2e2e] bg-[#121212] p-8 text-center space-y-2">
              <p className="text-base font-medium text-slate-200">No posts published yet.</p>
              <p className="text-sm text-slate-400">Check back soon for write-ups and project notes.</p>
            </div>
          ) : (
            <div className="space-y-4">
              {posts.map((post) => (
                <article key={post.slug}>
                  <Link
                    href={`/blog/${post.slug}`}
                    className="group block rounded-xl border border-[#2e2e2e] border-l-4 border-l-rose-400 bg-[#121212] px-5 py-4 sm:px-6 sm:py-5 transition-all duration-300 ease-out hover:-translate-y-0.5 hover:bg-[#1c1c1c] hover:border-rose-400 shadow-md shadow-black/50"
                  >
                    <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs font-mono text-slate-400 mb-1.5">
                      <span className="inline-flex items-center gap-1.5 text-rose-300">
                        <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
                        <time dateTime={post.date}>{formatBlogDate(post.date)}</time>
                      </span>
                      <span className="inline-flex items-center gap-1.5">
                        <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>{post.readingTimeMinutes} min read</span>
                      </span>
                    </div>

                    <h2 className="text-base sm:text-lg font-bold tracking-tight text-white group-hover:text-rose-200 transition-colors">
                      {post.title}
                    </h2>

                    <p className="mt-1.5 text-sm text-slate-300 leading-snug">
                      {post.summary}
                    </p>

                    <div className="mt-3 flex flex-wrap items-center justify-between gap-2">
                      <div className="flex flex-wrap gap-1.5">
                        {post.tags.map((tag) => (
                          <span
                            key={tag}
                            className="rounded-md px-2 py-0.5 font-mono text-[11px] font-medium border border-rose-400/30 bg-rose-500/10 text-rose-300"
                          >
                            #{tag}
                          </span>
                        ))}
                      </div>

                      <span className="inline-flex items-center gap-1.5 text-xs font-mono font-medium text-rose-300 group-hover:text-rose-200 transition-colors">
                        <span>Read post</span>
                        <ArrowRight
                          className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5"
                          aria-hidden="true"
                        />
                      </span>
                    </div>
                  </Link>
                </article>
              ))}
            </div>
          )}
        </div>
      </main>
      <Footer />
    </div>
  );
}
