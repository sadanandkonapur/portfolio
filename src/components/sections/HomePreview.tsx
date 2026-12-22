import { formatPostDate, getPosts } from "@/data/blog";
import { projects, experience } from "@/data/content";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import Link from "next/link";

export function HomePreview() {
  const latestPosts = getPosts().slice(0, 2);
  return (
    <div className="wrap">
      <section id="work" className="home-section" aria-labelledby="work-title">
        <div className="section-heading">
          <h2 id="work-title">Selected projects</h2>
          <Link href="/projects" className="text-link">
            All projects <ArrowRight size={17} />
          </Link>
        </div>
        <div className="project-grid">
          {projects.map((p, index) => (
            <Link
              className="project-link"
              href={p.liveUrl ?? "/projects#" + p.id}
              key={p.id}
              {...(p.liveUrl
                ? {
                    target: "_blank",
                    rel: "noreferrer",
                    "aria-label": `${p.title} — open the HireDesk website`,
                  }
                : {})}
            >
              <div className="project-card-top">
                <span className="project-number">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <p className="caption">{p.category}</p>
              </div>
              <h3>
                {p.title} <ArrowUpRight size={20} />
              </h3>
              <p className="summary">{p.summary}</p>
              {p.status && !p.summary.toLowerCase().includes(p.status.toLowerCase()) && (
                <p className="project-card-status">{p.status}</p>
              )}
              <ul className="tags">
                {p.tags.map((tag) => (
                  <li key={tag}>{tag}</li>
                ))}
              </ul>
            </Link>
          ))}
        </div>
      </section>
      {latestPosts.length > 0 && (
        <section className="home-section" aria-labelledby="writing-title">
          <div className="section-heading">
            <h2 id="writing-title">Latest writing</h2>
            <Link href="/blog" className="text-link">
              All posts <ArrowRight size={17} />
            </Link>
          </div>
          <ul className="home-posts">
            {latestPosts.map((post) => (
              <li key={post.slug}>
                <Link href={`/blog/${post.slug}`} className="post-card">
                  <p className="caption">
                    <time dateTime={post.date}>{formatPostDate(post.date)}</time>
                  </p>
                  <h2>
                    {post.title} <ArrowUpRight size={20} />
                  </h2>
                  <p className="summary">{post.excerpt}</p>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      )}
      <section className="home-section current">
        <h2>Currently</h2>
        <div>
          <h3>
            {experience[0].role} at {experience[0].org}
          </h3>
          <p className="summary">
            I develop Next.js analytics dashboards, integrate Meta Ads, Shopify, and
            Google Ads, build n8n workflows, and develop a headless CMS website.
          </p>
          <Link href="/experience" className="text-link mt-5">
            See my experience <ArrowRight size={17} />
          </Link>
        </div>
      </section>
      <section className="home-section section-heading">
        <h2>Let’s work together.</h2>
        <Link href="/contact" className="action blue">
          Get in touch <ArrowUpRight size={17} />
        </Link>
      </section>
    </div>
  );
}
