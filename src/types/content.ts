export type BannerType = "sport" | "series" | "app" | "tv" | "movie";

export type SocialItem = {
  icon: string;
  color: string;
  label: string;
};

export type TvFilterKey =
  | "all"
  | "programs"
  | "lets-meet-4pm"
  | "hp-sport";

export type TvFilter = {
  key: TvFilterKey;
  label: string;
};

export type LivestreamCard = {
  title: string;
  sub: string;
  tag: string;
  tagBg: string;
  icon: string;
  from: string;
  to: string;
  category: TvFilterKey;
  href?: string;
};

export type ChartItem = {
  rank: number;
  title: string;
  subtitle: string;
  icon: string;
  color: string;
};

export type AppFeature = {
  icon: string;
  label: string;
};

export type BannerSlide = {
  type: BannerType;
  tag: string;
  title: string;
  sub: string;
  ctaText: string;
  ctaIcon: string;
  ctaClass: string;
  ctaLink: string;
  secondaryText: string;
  secondaryIcon: string;
  secondaryLink: string;
  img: string;
};

export type FAQItem = {
  question: string;
  answer: string;
};

export type JobSummary = {
  slug: string;
  title: string;
  location: string;
  type: string;
  summary: string;
};

export type JobDetail = JobSummary & {
  department: string;
  postedAt: string;
  overview: string[];
  responsibilities: string[];
  requirements: string[];
  perks: Array<{ title: string; description: string; icon: string }>;
};

export type MediaItem = {
  slug: string;
  title: string;
  subtitle: string;
  genre: string;
  badge?: string;
  image: string;
  href: string;
};
