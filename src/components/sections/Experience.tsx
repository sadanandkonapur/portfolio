import { experience } from "@/data/content";
import { Section } from "@/components/ui/Section";
import { Timeline } from "@/components/ui/Timeline";

export function Experience() {
  return (
    <Section id="experience" title="Experience">
      <Timeline items={experience} />
    </Section>
  );
}
