import type { MetadataRoute } from "next";
import { getPublishedPosts } from "@/lib/blog";

const site = "https://www.truopt.ai";

export default function sitemap(): MetadataRoute.Sitemap {
  const publicPaths = ["/", "/tr", "/pricing", "/tr/pricing", "/contact", "/tr/contact", "/privacy-policy", "/cookie-policy", "/terms-of-use", "/disclaimer", "/copyright-notice", "/kvkk", "/refund-policy", "/blog"];
  const pages: MetadataRoute.Sitemap = publicPaths.map((path) => ({
    url: site + path,
    changeFrequency: path === "/blog" ? "weekly" : "monthly",
    priority: path === "/" || path === "/tr" ? 1 : path === "/blog" ? 0.8 : 0.5
  }));
  const articles: MetadataRoute.Sitemap = getPublishedPosts().map((post) => ({
    url: site + "/blog/" + post.slug,
    lastModified: post.dateModified || post.datePublished,
    changeFrequency: "monthly",
    priority: 0.7
  }));
  return [...pages, ...articles];
}
