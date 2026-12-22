import {
  education,
  experience,
  faqs,
  projects,
  site,
  skills,
  summary,
} from "@/data/content";

const projectAnswer = projects
  .map((project) => {
    const status = project.status ? ` Status: ${project.status}.` : "";
    const link = project.liveUrl ? ` Website: ${project.liveUrl}` : "";
    return `${project.title}\n${project.description}${status} Built with ${project.tags.join(", ")}.${link}`;
  })
  .join("\n\n");

const experienceAnswer = experience
  .map((item) => {
    const bullets = (item.bullets ?? []).map((bullet) => `• ${bullet}`).join("\n");
    return `${item.role} at ${item.org} (${item.period})${bullets ? `\n${bullets}` : ""}`;
  })
  .join("\n\n");

const skillsAnswer = skills
  .map((group) => `${group.group}: ${group.items.join(", ")}`)
  .join("\n");

const educationAnswer = education
  .map((item) => `${item.degree}, ${item.school} (${item.period})`)
  .join("\n");

const contactAnswer = `You can contact Sadanand by email at ${site.email} or by phone at ${site.phoneDisplay}.
LinkedIn: ${site.socials.linkedin}
GitHub: ${site.socials.github}
Résumé: ${site.resumePage}`;

type Topic = {
  keywords: RegExp;
  answer: () => string;
};

const topics: Topic[] = [
  {
    keywords: /\b(hiredesk|hire desk|recruitment)\b/,
    answer: () => {
      const project = projects.find((item) => item.id === "hiredesk");
      if (!project) return projectAnswer;
      return `${project.title}\n${project.description}\n${(project.bullets ?? []).map((bullet) => `• ${bullet}`).join("\n")}\nBuilt with ${project.tags.join(", ")}.${project.liveUrl ? `\nWebsite: ${project.liveUrl}` : ""}`;
    },
  },
  {
    keywords: /\b(voice|speech)\b/,
    answer: () => {
      const project = projects.find((item) => item.id === "voice");
      if (!project) return projectAnswer;
      return `${project.title}\n${project.description}\n${(project.bullets ?? []).map((bullet) => `• ${bullet}`).join("\n")}\nBuilt with ${project.tags.join(", ")}.`;
    },
  },
  {
    keywords: /\b(built|build|projects?|portfolio|work samples?)\b/,
    answer: () => `Sadanand has built these projects:\n\n${projectAnswer}`,
  },
  {
    keywords: /\b(open|available|availability|hire|hiring|roles?|jobs?|internship|internships|opportunit(?:y|ies))\b/,
    answer: () =>
      `Yes. Sadanand is open to internships and entry-level roles in India and for US remote work.\n\nEmail: ${site.email}\nPhone: ${site.phoneDisplay}`,
  },
  {
    keywords: /\b(experience|worked|working|current role|bbetter|company|employer|intern)\b/,
    answer: () => experienceAnswer,
  },
  {
    keywords: /\b(tech|stack|skills?|technolog(?:y|ies)|languages?|tools?|frameworks?)\b/,
    answer: () => `Sadanand’s skills:\n\n${skillsAnswer}`,
  },
  {
    keywords: /\b(education|studying|study|college|degree|university|school|b\.?tech|diploma|graduat\w*)\b/,
    answer: () => educationAnswer,
  },
  {
    keywords: /\b(contact|email|phone|reach|linkedin|github|call)\b/,
    answer: () => contactAnswer,
  },
  {
    keywords: /\b(resume|résumé|cv)\b/,
    answer: () =>
      `You can read Sadanand’s résumé at ${site.resumePage} or download the PDF at ${site.resumeDownloadPath}.`,
  },
  {
    keywords: /\b(where|location|located|based|city|hyderabad)\b/,
    answer: () => `Sadanand is based in ${site.location}.`,
  },
  {
    keywords: /^(hi|hello|hey|hai|good (morning|afternoon|evening))[\s!.?]*$/,
    answer: () =>
      "Hello! You can ask about Sadanand’s projects, experience, skills, education, availability, or how to contact him.",
  },
];

const aboutTopic: Topic = {
  keywords: /\b(who|about|introduce|introduction|yourself|himself)\b/,
  answer: () => `${faqs[0].answer}\n\n${summary}`,
};

topics.push(aboutTopic);

export function answerFromPortfolio(question: string): string {
  const text = question.toLowerCase().replace(/[’]/g, "'").trim();
  const matches = topics.filter((topic) => topic.keywords.test(text));
  const specific = matches.filter((topic) => topic !== aboutTopic);
  if (specific.length > 0) {
    matches.splice(0, matches.length, ...specific);
  }

  if (matches.length === 0) {
    return `I can answer questions about Sadanand’s projects, experience, skills, education, availability, and contact details from his portfolio.\n\nFor anything else, email ${site.email}.`;
  }

  const unique = [...new Set(matches.map((topic) => topic.answer()))];
  return unique.slice(0, 2).join("\n\n");
}
