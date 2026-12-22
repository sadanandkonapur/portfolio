import { Section } from "@/components/ui/Section";
import { formatPostDate, getPosts, readingTime } from "@/data/blog";
import { ArrowUpRight } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Blog",
  description:
    "Writing by Sadanand Konapur on full stack development, API integrations, Next.js, and AI-powered applications.",
  alternates: { canonical: "/blog" },
};

export default function BlogPage() {
  const posts = getPosts();
  return (
    <Section id="blog" title="Blog">
      <p className="summary blog-intro">
        Notes on what I’m building: Next.js, API integrations, analytics dashboards and
        AI-powered apps.
      </p>
      {posts.length === 0 ? (
        <p className="summary">No posts yet. Check back soon.</p>
      ) : (
        <ul className="post-list">
          {posts.map((post) => (
            <li key={post.slug}>
              <Link href={`/blog/${post.slug}`} className="post-card">
                <p className="caption">
                  <time dateTime={post.date}>{formatPostDate(post.date)}</time> ·{" "}
                  {readingTime(post)} min read
                </p>
                <h2>
                  {post.title} <ArrowUpRight size={22} />
                </h2>
                <p className="summary">{post.excerpt}</p>
                <ul className="tags">
                  {post.tags.map((tag) => (
                    <li key={tag}>{tag}</li>
                  ))}
                </ul>
              </Link>
            </li>
          ))}
        </ul>
      )}
    </Section>
  );
}
