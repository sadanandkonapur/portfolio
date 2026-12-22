import type { ExperienceItem } from "@/data/content";

export function Timeline({ items }: { items: ExperienceItem[] }) {
  return (
    <ol>
      {items.map((item) => (
        <li key={item.org} className="record timeline">
          <div>
            <p className="caption">{item.period}</p>
            <h2>{item.org}</h2>
            <p className="summary">{item.location}</p>
          </div>
          <div>
            <h3>{item.role}</h3>
            <ul>
              {item.bullets?.map((bullet) => (
                <li key={bullet}>{bullet}</li>
              ))}
            </ul>
          </div>
        </li>
      ))}
    </ol>
  );
}
