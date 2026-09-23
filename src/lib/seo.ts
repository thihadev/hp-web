import type { Metadata } from "next";
import { site, siteUrl } from "@/content/site";

export function createMetadata(input: {
  title: string;
  description?: string;
  path?: string;
  images?: string[];
}): Metadata {
  const path = input.path ?? "/";
  const description = input.description ?? site.description;
  let url: string;
  try {
    url = new URL(path, siteUrl).toString();
  } catch {
    // Last-resort guard so a bad base URL can never break the build
    url = `https://example.com${path.startsWith("/") ? path : `/${path}`}`;
  }

  return {
    title: input.title,
    description,
    alternates: {
      canonical: url
    },
    openGraph: {
      title: input.title,
      description,
      url,
      siteName: site.name,
      images: input.images?.map((image) => ({ url: image })) ?? []
    },
    twitter: {
      card: "summary_large_image",
      title: input.title,
      description
    }
  };
}
