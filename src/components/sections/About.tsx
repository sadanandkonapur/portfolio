import { about, site } from "@/data/content";
import { Section } from "@/components/ui/Section";
import { ArrowUpRight } from "lucide-react";

export function About() {
  return (
    <Section id="about" title="About me">
      <div className="bio">
        <div>
          {about.body.map((text) => (
            <p key={text}>{text}</p>
          ))}
          <a
            href={site.resumePage}
            className="action ink mt-3"
          >
            View résumé <ArrowUpRight size={17} />
          </a>
          <a
            href={site.resumeDownloadPath}
            download="Sadanand-Konapur-Resume.pdf"
            className="text-link mt-3 ml-5"
          >
            Download PDF
          </a>
        </div>
        <dl>
          {about.facts.map((fact) => (
            <div key={fact.title}>
              <dt className="caption">{fact.title}</dt>
              <dd>{fact.detail}</dd>
            </div>
          ))}
        </dl>
      </div>
    </Section>
  );
}
