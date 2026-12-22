"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { FiArrowRight, FiCalendar, FiClock, FiSearch, FiTag, FiX } from "react-icons/fi";
import { filterBlogPosts, type SearchableBlogPost } from "@/lib/blog-search";

interface BlogSearchProps {
  posts: SearchableBlogPost[];
}

export default function BlogSearch({ posts }: BlogSearchProps) {
  const [query, setQuery] = useState("");
  const results = useMemo(() => filterBlogPosts(posts, query), [posts, query]);

  return (
    <div className="space-y-5">
      <div className="relative">
        <FiSearch
          className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-[#9AA7B5]"
          aria-hidden="true"
        />
        <input
          type="search"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="Search by title, tag, or keyword..."
          aria-label="Search blog posts"
          className="w-full rounded-xl border border-[#263041] bg-[#141A22] py-3 pl-11 pr-11 font-mono text-sm text-[#E6EDF3] outline-none transition-colors placeholder:text-[#6F7E8E] hover:border-[#344253] focus:border-[#7DD3FC] focus:ring-1 focus:ring-[#7DD3FC]/40"
        />
        {query.length > 0 && (
          <button
            type="button"
            onClick={() => setQuery("")}
            aria-label="Clear search"
            className="absolute right-3 top-1/2 -translate-y-1/2 rounded-lg p-1.5 text-[#9AA7B5] transition-colors hover:bg-[#1A222D] hover:text-[#F3F7FB] active:scale-95"
          >
            <FiX className="h-4 w-4" aria-hidden="true" />
          </button>
        )}
      </div>

      <p className="font-mono text-xs text-[#9AA7B5]">
        {results.length} of {posts.length} {posts.length === 1 ? "post" : "posts"}
      </p>

      {results.length === 0 ? (
        <div className="rounded-2xl border border-[#263041] bg-[#141A22] p-8 text-center space-y-2">
          <p className="text-base font-medium text-[#D7E1EA]">No posts match “{query.trim()}”.</p>
          <p className="text-sm text-[#9AA7B5]">Try a different keyword or tag.</p>
        </div>
      ) : (
        <div className="space-y-4">
          {results.map((post) => (
            <article key={post.slug}>
              <Link
                href={`/blog/${post.slug}`}
                className="group block rounded-xl border border-[#263041] border-l-4 border-l-[#7DD3FC] bg-[#141A22] px-5 py-4 sm:px-6 sm:py-5 transition-all duration-300 ease-out hover:-translate-y-0.5 hover:bg-[#1A222D] hover:border-[#7DD3FC] shadow-md shadow-black/30"
              >
                <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs font-mono text-[#9AA7B5] mb-2">
                  <span className="inline-flex items-center gap-1.5 text-[#BAE6FD]">
                    <FiCalendar className="h-3.5 w-3.5" aria-hidden="true" />
                    <time dateTime={post.date}>{post.formattedDate}</time>
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <FiClock className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>{post.readingTimeMinutes} min read</span>
                  </span>
                </div>

                <h2 className="text-base sm:text-lg font-bold tracking-tight text-[#F3F7FB] group-hover:text-[#E0F2FE] transition-colors">
                  {post.title}
                </h2>

                <p
                  className="mt-1.5 line-clamp-1 text-sm text-[#9AA7B5]"
                  title={post.summary}
                >
                  {post.summary}
                </p>

                <div className="mt-3 flex flex-wrap items-center justify-between gap-3">
                  <div className="flex flex-wrap items-center gap-1.5">
                    <FiTag className="h-3.5 w-3.5 text-[#9AA7B5]" aria-hidden="true" />
                    {post.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-md px-2 py-0.5 font-mono text-[11px] font-medium border border-[#7DD3FC]/30 bg-[#7DD3FC]/10 text-[#BAE6FD]"
                      >
                        #{tag}
                      </span>
                    ))}
                  </div>

                  <span className="inline-flex items-center gap-1.5 text-xs font-mono font-medium text-[#BAE6FD] group-hover:text-[#E0F2FE] transition-colors ml-auto">
                    <span>Read post</span>
                    <FiArrowRight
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
  );
}
