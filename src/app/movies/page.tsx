import { MediaGrid } from "@/components/media/media-grid";
import { getMovies } from "@/lib/repositories/site-repository";
import { createMetadata } from "@/lib/seo";

export const metadata = createMetadata({
  title: "Movie List - HEY Play Myanmar",
  description: "Browse the HEY Play cinema and exclusive movie list.",
  path: "/movies"
});

export default function MoviesPage() {
  return <MediaGrid title="Movie List" subtitle="Cinema Movies" items={getMovies()} />;
}
