import { faqs, recruiterFacts, site } from "@/data/content";
import { ArrowUpRight, Download, Mail } from "lucide-react";
import Link from "next/link";

export function RecruiterOverview() {
  return (
    <section
      id="recruiters"
      className="home-section recruiter"
      aria-labelledby="recruiters-title"
    >
      <div className="section-heading">
        <h2 id="recruiters-title">For recruiters</h2>
        <Link href="/resume" className="text-link">
          Read résumé <ArrowUpRight size={17} />
        </Link>
      </div>
      <dl className="recruiter-facts">
        {recruiterFacts.map((fact) => (
          <div key={fact.label}>
            <dt>{fact.label}</dt>
            <dd>{fact.value}</dd>
          </div>
        ))}
      </dl>
      <div className="recruiter-actions">
        <a
          className="action blue"
          href={site.resumeDownloadPath}
          download="Sadanand-Konapur-Resume.pdf"
        >
          Download résumé <Download size={17} />
        </a>
        <a className="action outline-action" href={`mailto:${site.email}`}>
          Email Sadanand <Mail size={17} />
        </a>
        <a
          className="action outline-action"
          href={site.socials.linkedin}
          target="_blank"
          rel="noreferrer"
        >
          LinkedIn <ArrowUpRight size={17} />
        </a>
      </div>
    </section>
  );
}

export function Faq() {
  return (
    <section id="faq" className="home-section" aria-labelledby="faq-title">
      <h2 id="faq-title">Frequently asked questions</h2>
      <div className="faq-list">
        {faqs.map((item) => (
          <details key={item.question} className="faq-item">
            <summary>{item.question}</summary>
            <p>{item.answer}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
