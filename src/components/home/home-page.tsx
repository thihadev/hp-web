import type { BannerSlide, MediaItem } from "@/types/content";
import { HeroSection } from "./hero-section";
import { SocialSection } from "./social-section";
import { SeriesRail } from "./series-rail";
import { MovieRail } from "./movie-rail";
import { AppDownload } from "./app-download";
import { TvChannel } from "./tv-channel";
import { SmartTvSection } from "./smart-tv-section";

type HomePageProps = {
  bannerSlides: BannerSlide[];
  seriesItems: MediaItem[];
  movieItems: MediaItem[];
};

export function HomePage({ bannerSlides, seriesItems, movieItems }: HomePageProps) {
  return (
    <main className="bg-base overflow-x-hidden">
      <HeroSection bannerSlides={bannerSlides} />

      <SocialSection />

      <SeriesRail seriesItems={seriesItems} />

      <MovieRail movieItems={movieItems} />

      <AppDownload />

      <TvChannel />

      <SmartTvSection />
    </main>
  );
}
