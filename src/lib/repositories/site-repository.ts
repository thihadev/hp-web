import { bannerSlides, faqItems, jobDetails, jobs, movieItems, seriesItems, site } from "@/content/site";

export function getSiteInfo() {
  return site;
}

export function getHomeContent() {
  return {
    bannerSlides,
    faqItems,
    seriesItems,
    movieItems
  };
}

export function getJobs() {
  return jobs;
}

export function getSeries() {
  return seriesItems;
}

export function getMovies() {
  return movieItems;
}

export function getJobBySlug(slug: string) {
  return jobDetails[slug] ?? null;
}
