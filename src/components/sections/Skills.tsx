import { skills } from "@/data/content";
import { Section } from "@/components/ui/Section";
import { Bot, Cloud, Database, CodeXml, Globe, Cable } from "lucide-react";

const icons = [CodeXml, Globe, Cable, Bot, Cloud, Database];

export function Skills() {
  return (
    <Section id="skills" title="Skills">
      {skills.map((group, i) => {
        const Icon = icons[i] || CodeXml;
        return (
          <div key={group.group} className="record">
            <h2 className="flex items-center gap-4">
              <Icon className="text-accent" size={24} />
              {group.group}
            </h2>
            <ul className="tags">
              {group.items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        );
      })}
    </Section>
  );
}
