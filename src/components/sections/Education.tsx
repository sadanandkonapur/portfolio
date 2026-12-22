import { education } from "@/data/content";
import { Section } from "@/components/ui/Section";

export function Education() {
  return (
    <Section id="education" title="Education" secondary>
      {education.map((item) => (
        <article className="record" key={item.degree}>
          <p className="caption">{item.period}</p>
          <div>
            <h3>{item.degree}</h3>
            <p className="summary">{item.school}</p>
          </div>
        </article>
      ))}
    </Section>
  );
}
