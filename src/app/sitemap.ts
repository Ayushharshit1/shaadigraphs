import type { MetadataRoute } from "next";
import { FILMS, PHOTOS, STORIES } from "@/data/shaadigraphs";

const BASE_URL = "https://shaadigraphs.in";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes = [
    "",
    "/films",
    "/photography",
    "/stories",
    "/about",
    "/team",
    "/services",
    "/testimonials",
    "/faqs",
    "/contact",
    "/enquire",
    "/portal",
    "/live",
    "/privacy",
  ].map((path) => ({
    url: `${BASE_URL}${path}`,
    lastModified: new Date(),
    changeFrequency: path === "" ? ("weekly" as const) : ("monthly" as const),
    priority: path === "" ? 1 : 0.8,
  }));

  const filmRoutes = FILMS.map((film) => ({
    url: `${BASE_URL}/films/${film.slug}`,
    lastModified: new Date(),
    changeFrequency: "monthly" as const,
    priority: 0.7,
  }));

  const storyRoutes = STORIES.map((story) => ({
    url: `${BASE_URL}/stories/${story.slug}`,
    lastModified: new Date(),
    changeFrequency: "monthly" as const,
    priority: 0.75,
  }));

  const photoCatSlugs = Array.from(
    new Set(PHOTOS.map((p) => p.category.toLowerCase().replace(/[^a-z0-9]+/g, "-")))
  ).map((slug) => ({
    url: `${BASE_URL}/photography/${slug}`,
    lastModified: new Date(),
    changeFrequency: "monthly" as const,
    priority: 0.65,
  }));

  return [...staticRoutes, ...filmRoutes, ...storyRoutes, ...photoCatSlugs];
}
