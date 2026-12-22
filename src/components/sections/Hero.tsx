import { GithubIcon, LinkedinIcon } from "@/components/ui/Icons";
import { Sculpture } from "@/components/Sculpture";
import { hero, site } from "@/data/content";
import { ArrowDown, ArrowUpRight, MapPin } from "lucide-react";

export function Hero() {
  const [first, last] = hero.name.split(" ");
  return (
    <section className="wrap intro" aria-label="Introduction">
      <div className="intro-copy">
        <div className="availability">
          <span className="status-dot" /> Open to work
          <span className="divider" />
          <MapPin size={15} />
          {site.location}
        </div>
        <h1>
          {first} <br />
          {last}
          <span>.</span>
        </h1>
        <p className="role">{hero.roles[0]}</p>
        <p className="pitch">{hero.pitch}</p>
        <div className="hero-links">
          <a className="action blue" href="#work">
            View projects <ArrowDown size={17} />
          </a>
          <a
            className="action outline-action"
            href={site.resumePage}
          >
            Résumé <ArrowUpRight size={17} />
          </a>
          <div className="socials">
            <a
              href={site.socials.github}
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub"
            >
              <GithubIcon className="size-5" />
            </a>
            <a
              href={site.socials.linkedin}
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn"
            >
              <LinkedinIcon className="size-5" />
            </a>
          </div>
        </div>
      </div>
      <Sculpture />
    </section>
  );
}
