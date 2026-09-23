import type { MetadataRoute } from "next";
import { jobDetails } from "@/content/site";
import { siteUrl } from "@/content/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticPaths = ["/", "/about", "/careers", "/career-detail", "/privacy", "/terms"];
  const careerPaths = Object.keys(jobDetails).map((slug) => `/careers/${slug}`);

  return [...staticPaths, ...careerPaths].map((path) => ({
    url: new URL(path, siteUrl).toString(),
    lastModified: new Date()
  }));
}
