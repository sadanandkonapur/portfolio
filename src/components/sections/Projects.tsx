import { projects } from "@/data/content";
import { Section } from "@/components/ui/Section";
import { ArrowUpRight } from "lucide-react";

export function Projects() {
  return (
    <Section id="projects" title="Projects">
      <div className="project-details">
        {projects.map((p, index) => (
          <article key={p.id} className="project-detail" id={p.id}>
            <div className="project-detail-index">
              <span className="project-number">
                {String(index + 1).padStart(2, "0")}
              </span>
              <p className="caption">{p.category}</p>
            </div>
            <div>
              <h2>
                {p.liveUrl ? (
                  <a
                    className="project-title-link"
                    href={p.liveUrl}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={`${p.title} — open the HireDesk website`}
                  >
                    {p.title} <ArrowUpRight size={22} />
                  </a>
                ) : (
                  p.title
                )}
              </h2>
              {p.status && <p className="caption project-status">{p.status}</p>}
              {!p.bullets && <p className="summary">{p.description}</p>}
              {p.bullets && (
                <ul className="project-bullets">
                  {p.bullets.map((bullet) => (
                    <li key={bullet}>{bullet}</li>
                  ))}
                </ul>
              )}
              <ul className="tags">
                {p.tags.map((tag) => (
                  <li key={tag}>{tag}</li>
                ))}
              </ul>
              {p.githubUrl && (
                <a
                  className="text-link mt-5 mr-5"
                  href={p.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                >
                  GitHub <ArrowUpRight size={16} />
                </a>
              )}
              {p.liveUrl && (
                <a
                  className="text-link mt-5"
                  href={p.liveUrl}
                  target="_blank"
                  rel="noreferrer"
                >
                  Visit website <ArrowUpRight size={16} />
                </a>
              )}
            </div>
          </article>
        ))}
      </div>
    </Section>
  );
}
