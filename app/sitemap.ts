import type { MetadataRoute } from "next";
import { siteUrl } from "@/data/site";
import { projects } from "@/data/projects";
import { FILMS } from "@/data/films";
import { workLinks } from "@/data/sessions";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    "/", ...workLinks.map(link => link.href), "/portfolio", "/contact",
    ...projects.map(project => `/albums/${project.id}`),
    ...FILMS.map(film => `/films/${film.id}`),
  ].map(path => ({ url: new URL(path, siteUrl).href }));
}
