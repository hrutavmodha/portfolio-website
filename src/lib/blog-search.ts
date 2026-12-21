export interface SearchableBlogPost {
  slug: string;
  title: string;
  summary: string;
  tags: string[];
  date: string;
  formattedDate: string;
  readingTimeMinutes: number;
}

export function filterBlogPosts(
  posts: readonly SearchableBlogPost[],
  query: string
): SearchableBlogPost[] {
  const terms = query.trim().toLowerCase().split(/\s+/).filter(Boolean);
  if (terms.length === 0) {
    return [...posts];
  }

  return posts.filter((post) => {
    const haystack = [post.title, post.slug, ...post.tags]
      .join(" ")
      .toLowerCase();

    return terms.every((term) => haystack.includes(term));
  });
}
