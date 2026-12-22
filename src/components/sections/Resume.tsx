import {
  education,
  experience,
  projects,
  site,
  skills,
  summary,
} from "@/data/content";
import { Section } from "@/components/ui/Section";
import { Download, Mail, Phone, Printer } from "lucide-react";
import Link from "next/link";
import { PrintButton } from "./PrintButton";

const resumeProjects = projects.filter(
  (project) => project.id === "hiredesk" || project.id === "voice",
);

export function Resume() {
  return (
    <Section id="resume" title="Résumé">
      <div className="resume-toolbar">
        <p>
          {site.role} · {site.location}
        </p>
        <div className="resume-actions">
          <a
            className="action blue"
            href={site.resumeDownloadPath}
            download="Sadanand-Konapur-Resume.pdf"
          >
            Download PDF <Download size={17} />
          </a>
          <a className="action outline-action" href="#resume-pdf">
            Open PDF
          </a>
          <PrintButton />
          <Link className="action outline-action" href="/contact">
            Contact
          </Link>
        </div>
      </div>

      <article className="resume-sheet" aria-label="Résumé of Sadanand Konapur">
        <header className="resume-header">
          <h2>Sadanand Konapur</h2>
          <p className="resume-role">{site.role}</p>
          <ul className="resume-contact">
            <li>{site.location}</li>
            <li>
              <a href={`tel:${site.phone}`}>
                <Phone size={14} aria-hidden /> {site.phoneDisplay}
              </a>
            </li>
            <li>
              <a href={`mailto:${site.email}`}>
                <Mail size={14} aria-hidden /> {site.email}
              </a>
            </li>
            <li>
              <a href={site.socials.linkedin} target="_blank" rel="noreferrer">
                linkedin.com/in/sadanandkonapur
              </a>
            </li>
            <li>
              <a href={site.socials.github} target="_blank" rel="noreferrer">
                github.com/sadanandkonapur
              </a>
            </li>
            <li>
              <a href={site.resumeWebsite} target="_blank" rel="noreferrer">
                sadanandk.in
              </a>
            </li>
          </ul>
        </header>

        <section className="resume-block" aria-labelledby="resume-summary">
          <h3 id="resume-summary">Professional Summary</h3>
          <p>
            {summary} Focused on building user-centric software solutions and
            solving real-world business problems.
          </p>
        </section>

        <section className="resume-block" aria-labelledby="resume-experience">
          <h3 id="resume-experience">Experience</h3>
          {experience.map((item) => (
            <div className="resume-entry" key={item.org}>
              <div className="resume-entry-head">
                <h4>{item.org}</h4>
                <p>{item.location}</p>
              </div>
              <div className="resume-entry-head">
                <p>
                  <strong>{item.role}</strong>
                </p>
                <p>{item.period}</p>
              </div>
              <ul>
                {item.bullets?.map((bullet) => (
                  <li key={bullet}>{bullet}</li>
                ))}
              </ul>
            </div>
          ))}
        </section>

        <section className="resume-block" aria-labelledby="resume-projects">
          <h3 id="resume-projects">Projects</h3>
          {resumeProjects.map((project) => (
            <div className="resume-entry" key={project.id}>
              <div className="resume-entry-head">
                <h4>
                  {project.liveUrl ? (
                    <a
                      className="project-title-link"
                      href={project.liveUrl}
                      target="_blank"
                      rel="noreferrer"
                    >
                      {project.title}
                    </a>
                  ) : (
                    project.title
                  )}
                </h4>
                <p className="resume-tech">{project.tags.join(", ")}</p>
              </div>
              {project.bullets ? (
                <ul>
                  {project.bullets.map((bullet) => (
                    <li key={bullet}>{bullet}</li>
                  ))}
                </ul>
              ) : (
                <p>{project.description}</p>
              )}
            </div>
          ))}
        </section>

        <section className="resume-block" aria-labelledby="resume-skills">
          <h3 id="resume-skills">Technical Skills</h3>
          <dl className="resume-skills">
            {skills.map((group) => (
              <div key={group.group}>
                <dt>{group.group}</dt>
                <dd>{group.items.join(", ")}</dd>
              </div>
            ))}
          </dl>
        </section>

        <section className="resume-block" aria-labelledby="resume-education">
          <h3 id="resume-education">Education</h3>
          {education.map((item) => (
            <div className="resume-entry" key={item.degree}>
              <div className="resume-entry-head">
                <h4>{item.school}</h4>
                <p>{item.period}</p>
              </div>
              <p>{item.degree}</p>
            </div>
          ))}
        </section>
      </article>
      <section
        id="resume-pdf"
        className="resume-pdf"
        aria-labelledby="resume-pdf-title"
      >
        <div className="resume-pdf-heading">
          <h2 id="resume-pdf-title">Résumé PDF</h2>
          <div className="resume-actions">
            <a
              className="action blue"
              href={site.resumeDownloadPath}
              download="Sadanand-Konapur-Resume.pdf"
            >
              Download PDF <Download size={17} />
            </a>
            <a className="action outline-action" href={site.resumePath}>
              Open PDF file
            </a>
          </div>
        </div>
        <a
          className="resume-pdf-image"
          href={site.resumePath}
          aria-label="Open the Sadanand Konapur résumé PDF"
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/resume-preview.png"
            alt="Résumé of Sadanand Konapur, Full Stack Developer"
            width={957}
            height={1357}
            loading="lazy"
          />
        </a>
        <object
          className="resume-pdf-frame"
          data={`${site.resumePath}#view=FitH`}
          type="application/pdf"
          aria-label="Sadanand Konapur résumé PDF"
        >
          <iframe
            className="resume-pdf-frame"
            src={`${site.resumePath}#view=FitH`}
            title="Sadanand Konapur résumé PDF"
          />
          <p>
            The PDF preview is unavailable in this browser.{" "}
            <a href={site.resumeDownloadPath} download="Sadanand-Konapur-Resume.pdf">
              Download the PDF
            </a>
            .
          </p>
        </object>
      </section>
      <p className="resume-note">
        <Printer size={15} aria-hidden /> You can also print this page or save
        it as a PDF from the print dialog.
      </p>
    </Section>
  );
}
