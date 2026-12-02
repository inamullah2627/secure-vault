import type { MetadataRoute } from "next";
import { getPublishedPosts } from "@/content/blog-posts";

const siteUrl = "https://secure-vault-password-notes.vercel.app";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticPages: MetadataRoute.Sitemap = [
    { url: siteUrl, changeFrequency: "monthly", priority: 1 },
    { url: `${siteUrl}/password-generator`, changeFrequency: "monthly", priority: 0.9 },
    { url: `${siteUrl}/security`, changeFrequency: "monthly", priority: 0.8 },
    { url: `${siteUrl}/blog`, changeFrequency: "weekly", priority: 0.8 },
    { url: `${siteUrl}/about`, changeFrequency: "yearly", priority: 0.6 },
    { url: `${siteUrl}/contact`, changeFrequency: "yearly", priority: 0.5 },
    { url: `${siteUrl}/privacy-policy`, changeFrequency: "yearly", priority: 0.3 },
    { url: `${siteUrl}/terms-and-conditions`, changeFrequency: "yearly", priority: 0.3 },
  ];

  const blogPosts: MetadataRoute.Sitemap = getPublishedPosts().map((post) => ({
    url: `${siteUrl}/blog/${post.slug}`,
    lastModified: "2026-11-24",
    changeFrequency: "monthly",
    priority: 0.7,
    images: post.featuredImage ? [`${siteUrl}${post.featuredImage.src}`] : undefined,
  }));

  return [...staticPages, ...blogPosts];
}
