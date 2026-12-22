import React from "react";
import type { Metadata } from "next";
import { FiBookOpen } from "react-icons/fi";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import BlogSearch from "@/components/BlogSearch";
import { getPublishedPosts } from "@/lib/blog";
import { formatBlogDate } from "@/lib/blog-utils";
import type { SearchableBlogPost } from "@/lib/blog-search";

export const metadata: Metadata = {
  title: "Blog | Hrutav Modha",
  description:
    "Notes and technical write-ups on compilers, web runtimes, backend systems, and engineering projects built from first principles.",
};

export default function BlogPage() {
  const posts: SearchableBlogPost[] = getPublishedPosts().map((post) => ({
    slug: post.slug,
    title: post.title,
    summary: post.summary,
    tags: post.tags,
    date: post.date,
    formattedDate: formatBlogDate(post.date),
    readingTimeMinutes: post.readingTimeMinutes,
  }));

  return (
    <div className="min-h-screen bg-[#0B0F14] text-[#E6EDF3] flex flex-col font-sans">
      <Navbar />
      <main className="flex-1 py-16 sm:py-20">
        <div className="mx-auto w-full px-8 sm:px-10 lg:px-14">
          <div className="space-y-2 mb-12" data-reveal>
            <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#F3F7FB] font-mono flex items-center gap-2.5">
              <FiBookOpen className="h-5 w-5 text-[#7DD3FC]" aria-hidden="true" />
              <span>Blog</span>
            </h1>
            <p className="text-sm sm:text-base text-[#C2CEDA] max-w-none">
              Technical notes, stories behind projects, and lessons from building things from first principles.
            </p>
          </div>

          {posts.length === 0 ? (
            <div className="rounded-2xl border border-[#263041] bg-[#141A22] p-8 text-center space-y-2">
              <p className="text-base font-medium text-[#D7E1EA]">No posts published yet.</p>
              <p className="text-sm text-[#9AA7B5]">Check back soon for write-ups and project notes.</p>
            </div>
          ) : (
            <BlogSearch posts={posts} />
          )}
        </div>
      </main>
      <Footer />
    </div>
  );
}
