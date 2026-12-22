import { getPosts } from "@/data/blog";
import { nav, site } from "@/data/content";
import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date("2026-12-22");
  const pages: MetadataRoute.Sitemap = nav.map((item) => ({
    url: `${site.url}${item.href === "/" ? "" : item.href}`,
    lastModified,
    changeFrequency: "monthly" as const,
    priority: item.href === "/" ? 1 : item.href === "/resume" ? 0.9 : 0.8,
  }));

  const posts: MetadataRoute.Sitemap = getPosts().map((post) => ({
    url: `${site.url}/blog/${post.slug}`,
    lastModified: new Date(post.date),
    changeFrequency: "yearly",
    priority: 0.6,
  }));

  return [
    ...pages,
    ...posts,
    {
      url: `${site.url}${site.resumePath}`,
      lastModified,
      changeFrequency: "monthly",
      priority: 0.7,
    },
  ];
}
