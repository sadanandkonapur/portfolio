import { formatPostDate, getPosts } from "@/data/blog";
import {
  education,
  experience,
  faqs,
  projects,
  site,
  skills,
  summary,
} from "@/data/content";

export const dynamic = "force-static";

export function GET() {
  const lines = [
    `# ${site.name}`,
    "",
    `> ${summary}`,
    "",
    `- Role: ${site.role}`,
    `- Location: ${site.location}`,
    `- Email: ${site.email}`,
    `- Phone: ${site.phoneDisplay}`,
    `- LinkedIn: ${site.socials.linkedin}`,
    `- GitHub: ${site.socials.github}`,
    `- Website listed on résumé: ${site.resumeWebsite}`,
    `- Availability: Open to internships and entry-level roles, India and US remote`,
    "",
    "## Pages",
    "",
    `- [Home](${site.url}/)`,
    `- [Projects](${site.url}/projects)`,
    `- [Experience](${site.url}/experience)`,
    `- [Skills](${site.url}/skills)`,
    `- [Blog](${site.url}/blog)`,
    `- [About](${site.url}/about)`,
    `- [Résumé](${site.url}/resume)`,
    `- [Résumé PDF](${site.url}/resume.pdf)`,
    `- [Contact](${site.url}/contact)`,
    "",
    "## Experience",
    "",
    ...experience.flatMap((item) => [
      `### ${item.role}, ${item.org}`,
      "",
      `${item.location} · ${item.period}`,
      "",
      ...(item.bullets ?? []).map((bullet) => `- ${bullet}`),
      "",
    ]),
    "## Projects",
    "",
    ...projects.flatMap((project) => [
      `### ${project.title}`,
      "",
      project.description,
      "",
      `Technologies: ${project.tags.join(", ")}`,
      ...(project.status ? [`Status: ${project.status}`] : []),
      "",
    ]),
    "## Blog posts",
    "",
    ...getPosts().map(
      (post) =>
        `- [${post.title}](${site.url}/blog/${post.slug}) (${formatPostDate(post.date)}): ${post.excerpt}`,
    ),
    "",
    "## Skills",
    "",
    ...skills.map((group) => `- ${group.group}: ${group.items.join(", ")}`),
    "",
    "## Education",
    "",
    ...education.map(
      (item) => `- ${item.degree}, ${item.school}, ${item.period}`,
    ),
    "",
    "## Questions and answers",
    "",
    ...faqs.flatMap((item) => [`### ${item.question}`, "", item.answer, ""]),
  ];

  return new Response(lines.join("\n"), {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
    },
  });
}
