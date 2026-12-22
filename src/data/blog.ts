/**
 * Blog posts. Newest first is handled by `getPosts()`, so order here doesn't matter.
 *
 * To add a post: copy an object below, give it a unique `slug` (used in the URL,
 * /blog/<slug>), and write the body as a list of blocks. Set `draft: true` to keep
 * a post out of the site, sitemap and llms.txt until it's ready.
 */

export type PostBlock =
  | { type: "p"; text: string }
  | { type: "h2"; text: string }
  | { type: "ul"; items: string[] }
  | { type: "code"; code: string; language?: string };

export type Post = {
  slug: string;
  title: string;
  /** One or two sentences shown on the list page and used as the meta description. */
  excerpt: string;
  /** ISO date, e.g. "2026-12-22". */
  date: string;
  tags: string[];
  body: PostBlock[];
  draft?: boolean;
};

const posts: Post[] = [
  {
    slug: "my-journey-into-full-stack-development",
    title: "My Journey into Full Stack Development: Learning, Building and Exploring Technology",
    excerpt:
      "Every developer starts somewhere. For me, the journey has been about learning new technologies, trying different ideas, building projects and understanding how things work in the real world.",
    date: "2026-12-22",
    tags: ["Full Stack", "Next.js", "AI", "Learning"],
    body: [
      {
        type: "p",
        text: "Every developer starts somewhere. For me, the journey has been about learning new technologies, trying different ideas, building projects and understanding how things work in the real world.",
      },
      {
        type: "p",
        text: "I started my journey with an interest in technology and software development. As I continued learning, I became more interested in building web applications and exploring how different technologies work together.",
      },
      { type: "h2", text: "From Learning to Building" },
      {
        type: "p",
        text: "During my learning journey, I explored programming languages and technologies like Python, JavaScript, React and Next.js. Initially, understanding how everything connected was challenging, but working on practical projects helped me improve my understanding.",
      },
      {
        type: "p",
        text: "I slowly started moving beyond just learning concepts and began applying them to real-world projects.",
      },
      { type: "h2", text: "My Experience as a Full Stack Developer Intern" },
      {
        type: "p",
        text: "Currently, I am working as a Full Stack Developer Intern at BBetter. This experience has given me an opportunity to work on practical development tasks and understand how technology is used to solve business problems.",
      },
      {
        type: "p",
        text: "Some of the areas I have worked on include:",
      },
      {
        type: "ul",
        items: [
          "Developing analytics dashboards using Next.js.",
          "Integrating Meta Ads API and Shopify Admin API.",
          "Working with advertising metrics like CPC, CPM, frequency and ROAS.",
          "Building automation workflows using n8n and Google Sheets.",
          "Developing websites using Next.js and WordPress REST API.",
          "Working with Google Apps Script for business analytics automation.",
        ],
      },
      {
        type: "p",
        text: "One important thing I have understood is that development is not just about writing code. It is also about understanding the problem, finding the right approach and creating something useful.",
      },
      { type: "h2", text: "Exploring AI and Building Projects" },
      {
        type: "p",
        text: "Along with web development, I have also been exploring Artificial Intelligence and its applications.",
      },
      {
        type: "p",
        text: "One of my projects is an AI Voice Assistant built using Python, LangChain, speech recognition and LLM integration. The idea behind this project was to create an assistant that allows users to interact with AI through voice.",
      },
      {
        type: "p",
        text: "I am also working on HireDesk, an AI-powered recruitment management platform. The goal is to make recruitment processes easier through features like resume parsing, candidate-job matching and recruitment tracking.",
      },
      {
        type: "p",
        text: "Working on these projects has helped me explore new technologies and understand how AI can be integrated into practical applications.",
      },
      { type: "h2", text: "Learning Beyond Development" },
      {
        type: "p",
        text: "Apart from coding, I also enjoy being part of technical communities.",
      },
      {
        type: "p",
        text: "I am a Core Member of the AWS Cloud Club at MLRITM, where I support workshops and hands-on sessions related to cloud computing.",
      },
      {
        type: "p",
        text: "I am also part of the GeeksforGeeks Campus Chapter, contributing to technical events, coding contests and DSA practice sessions.",
      },
      {
        type: "p",
        text: "These experiences have helped me learn from others, participate in technical activities and improve my teamwork skills.",
      },
      { type: "h2", text: "What I Have Learned So Far" },
      {
        type: "p",
        text: "My journey has taught me a few important things:",
      },
      {
        type: "ul",
        items: [
          "Learning becomes easier when you start building things.",
          "Real-world projects teach you things that tutorials sometimes cannot.",
          "Debugging is an important part of becoming a better developer.",
          "Exploring new technologies helps you think differently.",
          "It is okay not to know everything. What matters is the willingness to learn.",
        ],
      },
      { type: "h2", text: "What’s Next?" },
      {
        type: "p",
        text: "I believe I still have a lot to learn and explore. I want to continue improving my development skills, work on meaningful projects, explore AI and build solutions that solve real-world problems.",
      },
      {
        type: "p",
        text: "This is just one part of my journey, and I am excited about what comes next.",
      },
      {
        type: "p",
        text: "Keep learning. Keep building. Keep growing.",
      },
    ],
  },
];

export function getPosts(): Post[] {
  return posts
    .filter((post) => !post.draft)
    .sort((a, b) => b.date.localeCompare(a.date));
}

export function getPost(slug: string): Post | undefined {
  return getPosts().find((post) => post.slug === slug);
}

export function formatPostDate(date: string): string {
  return new Date(date + "T00:00:00Z").toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  });
}

/** Rough reading time at ~220 words per minute. */
export function readingTime(post: Post): number {
  const words = post.body
    .map((block) =>
      block.type === "ul"
        ? block.items.join(" ")
        : block.type === "code"
          ? block.code
          : block.text,
    )
    .join(" ")
    .split(/\s+/).length;
  return Math.max(1, Math.round(words / 220));
}
