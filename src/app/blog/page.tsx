import React from "react";
import Link from "next/link";
import type { Metadata } from "next";
import { ArrowRight, BookOpenText, Calendar, Clock, Tag } from "lucide-react";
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
    <div className="min-h-screen bg-[#0B0F14] text-[#E6EDF3] flex flex-col font-sans">
      <Navbar />
      <main className="flex-1 py-16 sm:py-20">
        <div className="mx-auto max-w-5xl px-6">
          <div className="space-y-2 mb-12">
            <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#F3F7FB] font-mono flex items-center gap-2.5">
              <BookOpenText className="h-5 w-5 text-[#3DD6C3]" aria-hidden="true" />
              <span>Blog</span>
            </h1>
            <p className="text-sm sm:text-base text-[#C2CEDA] max-w-2xl">
              Technical notes, stories behind projects, and lessons from building things from first principles.
            </p>
          </div>

          {posts.length === 0 ? (
            <div className="rounded-2xl border border-[#263041] bg-[#141A22] p-8 text-center space-y-2">
              <p className="text-base font-medium text-[#D7E1EA]">No posts published yet.</p>
              <p className="text-sm text-[#9AA7B5]">Check back soon for write-ups and project notes.</p>
            </div>
          ) : (
            <div className="space-y-4">
              {posts.map((post) => (
                <article key={post.slug}>
                  <Link
                    href={`/blog/${post.slug}`}
                    className="group block rounded-xl border border-[#263041] border-l-4 border-l-[#3DD6C3] bg-[#141A22] px-5 py-4 sm:px-6 sm:py-5 transition-all duration-300 ease-out hover:-translate-y-0.5 hover:bg-[#1A222D] hover:border-[#3DD6C3] shadow-md shadow-black/30"
                  >
                    <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs font-mono text-[#9AA7B5] mb-1.5">
                      <span className="inline-flex items-center gap-1.5 text-[#5FE3D2]">
                        <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
                        <time dateTime={post.date}>{formatBlogDate(post.date)}</time>
                      </span>
                      <span className="inline-flex items-center gap-1.5">
                        <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>{post.readingTimeMinutes} min read</span>
                      </span>
                    </div>

                    <h2 className="text-base sm:text-lg font-bold tracking-tight text-[#F3F7FB] group-hover:text-[#B7FFF5] transition-colors">
                      {post.title}
                    </h2>

                    <p className="mt-1.5 text-sm text-[#C2CEDA] leading-snug">
                      {post.summary}
                    </p>

                    <div className="mt-3 flex flex-wrap items-center justify-between gap-2">
                      <div className="flex flex-wrap items-center gap-1.5">
                        <Tag className="h-3.5 w-3.5 text-[#9AA7B5]" aria-hidden="true" />
                        {post.tags.map((tag) => (
                          <span
                            key={tag}
                            className="rounded-md px-2 py-0.5 font-mono text-[11px] font-medium border border-[#3DD6C3]/30 bg-[#3DD6C3]/10 text-[#5FE3D2]"
                          >
                            #{tag}
                          </span>
                        ))}
                      </div>

                      <span className="inline-flex items-center gap-1.5 text-xs font-mono font-medium text-[#5FE3D2] group-hover:text-[#B7FFF5] transition-colors">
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
