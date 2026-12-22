import { site } from "@/data/content";
import { formatPostDate, getPost, getPosts, readingTime } from "@/data/blog";
import { ArrowLeft } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

export const dynamicParams = false;

export function generateStaticParams() {
  return getPosts().map((post) => ({ slug: post.slug }));
}

export async function generateMetadata(
  props: PageProps<"/blog/[slug]">,
): Promise<Metadata> {
  const { slug } = await props.params;
  const post = getPost(slug);
  if (!post) return {};
  return {
    title: post.title,
    description: post.excerpt,
    alternates: { canonical: `/blog/${post.slug}` },
    openGraph: {
      type: "article",
      title: post.title,
      description: post.excerpt,
      publishedTime: post.date,
      authors: [site.name],
      tags: post.tags,
    },
  };
}

export default async function PostPage(props: PageProps<"/blog/[slug]">) {
  const { slug } = await props.params;
  const post = getPost(slug);
  if (!post) notFound();

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.excerpt,
    datePublished: post.date,
    url: `${site.url}/blog/${post.slug}`,
    keywords: post.tags.join(", "),
    author: { "@id": `${site.url}/#person` },
  };

  return (
    <article className="wrap page-section post" aria-labelledby="post-title">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
        }}
      />
      <Link href="/blog" className="text-link post-back">
        <ArrowLeft size={16} /> All posts
      </Link>
      <p className="caption">
        <time dateTime={post.date}>{formatPostDate(post.date)}</time> ·{" "}
        {readingTime(post)} min read
      </p>
      <h1 id="post-title">{post.title}</h1>
      <ul className="tags">
        {post.tags.map((tag) => (
          <li key={tag}>{tag}</li>
        ))}
      </ul>
      <div className="post-body">
        {post.body.map((block, i) => {
          switch (block.type) {
            case "h2":
              return <h2 key={i}>{block.text}</h2>;
            case "ul":
              return (
                <ul key={i}>
                  {block.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              );
            case "code":
              return (
                <pre key={i} data-language={block.language}>
                  <code>{block.code}</code>
                </pre>
              );
            default:
              return <p key={i}>{block.text}</p>;
          }
        })}
      </div>
      <footer className="post-footer">
        <p className="summary">
          Questions or feedback? <Link href="/contact">Get in touch</Link>.
        </p>
        <Link href="/blog" className="text-link">
          <ArrowLeft size={16} /> All posts
        </Link>
      </footer>
    </article>
  );
}
