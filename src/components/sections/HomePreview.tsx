import { projects, experience } from "@/data/content";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import Link from "next/link";

export function HomePreview() {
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
            <Link className="project-link" href={"/projects#" + p.id} key={p.id}>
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
