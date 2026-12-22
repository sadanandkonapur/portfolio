/**
 * Blog posts. Newest first is handled by `getPosts()`, so order here doesn't matter.
 *
 * To add a post: copy an object below, give it a unique `slug` (used in the URL,
 * /blog/<slug>), and write the body as a list of blocks. Set `draft: true` to keep
 * a post out of the site, sitemap and llms.txt until it's ready.
 *
 * TODO: the two starter posts are drafted from the résumé — review and rewrite
 * them in your own words before publishing.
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
    slug: "meta-ads-vs-shopify-revenue-utm-attribution",
    title: "Comparing Meta Ads spend with real Shopify revenue using UTM attribution",
    excerpt:
      "Ad platforms report their own conversions. Here’s how I joined Meta Ads data with Shopify orders through UTM parameters to see what campaigns actually earn.",
    date: "2026-12-22",
    tags: ["Next.js", "Meta Ads API", "Shopify Admin API", "UTM Attribution"],
    body: [
      {
        type: "p",
        text: "Every ad platform reports its own conversions, and those numbers rarely match what the store actually sold. At BBetter I built a Next.js dashboard that puts Meta Ads metrics next to Shopify revenue so the team can judge campaigns on real orders.",
      },
      { type: "h2", text: "The two data sources" },
      {
        type: "ul",
        items: [
          "Meta Ads API: spend, impressions, clicks, CPC, CPM, frequency and the platform’s own ROAS, per campaign and per day.",
          "Shopify Admin API: orders with their totals and the landing-site URL the customer arrived on.",
        ],
      },
      {
        type: "p",
        text: "The link between them is the UTM parameters on each ad’s destination URL. If every ad uses a consistent utm_campaign value, an order’s landing URL tells you which campaign brought the customer in.",
      },
      { type: "h2", text: "Joining them" },
      {
        type: "code",
        language: "ts",
        code: `function campaignFromOrder(order: { landing_site?: string }) {
  if (!order.landing_site) return null;
  const url = new URL(order.landing_site, "https://store.example");
  return url.searchParams.get("utm_campaign");
}`,
      },
      {
        type: "p",
        text: "Group Shopify revenue by that campaign key, group Meta spend by the same key, and divide. The result is a store-side ROAS you can compare week over week with the number Meta reports.",
      },
      { type: "h2", text: "What I’d tell myself at the start" },
      {
        type: "ul",
        items: [
          "Agree on a UTM naming convention before launching campaigns. Fixing it afterwards means mapping tables.",
          "Expect orders with no UTM data (direct visits, cleared links), and show them as their own row instead of hiding them.",
          "Cache API responses. Both APIs rate-limit, and a dashboard reload shouldn’t refetch a month of data.",
        ],
      },
      {
        type: "p",
        text: "The same approach later extended to Google Ads with only a new fetcher. The join on campaign key stayed the same.",
      },
    ],
  },
  {
    slug: "headless-cms-nextjs-wordpress-rest-api",
    title: "Building a headless CMS site with Next.js and the WordPress REST API",
    excerpt:
      "Keep WordPress for editing, use Next.js for the site. Notes on Custom Post Types, fetching content, and keeping pages fast.",
    date: "2026-12-10",
    tags: ["Next.js", "WordPress REST API", "Headless CMS"],
    body: [
      {
        type: "p",
        text: "Content editors know WordPress, and developers want a modern front end. A headless setup gives both: WordPress stores and edits the content, and a Next.js site fetches it over the REST API and renders it.",
      },
      { type: "h2", text: "Custom Post Types for structured content" },
      {
        type: "p",
        text: "Instead of putting everything into posts and pages, register Custom Post Types for each kind of content (for example services or case studies) and enable show_in_rest so they appear under /wp-json/wp/v2/.",
      },
      {
        type: "code",
        language: "ts",
        code: `const res = await fetch(
  \`\${process.env.WP_URL}/wp-json/wp/v2/services?_embed\`,
);
const services = await res.json();`,
      },
      { type: "h2", text: "Things worth getting right" },
      {
        type: "ul",
        items: [
          "Use _embed to get featured images and authors in the same request instead of one call per item.",
          "Render WordPress HTML carefully. Sanitize it, or map known blocks to your own components.",
          "Build pages statically and revalidate them, so a slow WordPress host doesn’t slow down every visit.",
        ],
      },
      {
        type: "p",
        text: "Editors keep the dashboard they’re used to, and the public site stays fast and fully under the front end’s control.",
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
