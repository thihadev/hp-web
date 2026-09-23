import { MediaGrid } from "@/components/media/media-grid";
import { getSeries } from "@/lib/repositories/site-repository";
import { createMetadata } from "@/lib/seo";

export const metadata = createMetadata({
  title: "Series List - HEY Play Myanmar",
  description: "Browse the HEY Play original and collaborated series list.",
  path: "/series"
});

export default function SeriesPage() {
  return <MediaGrid title="Series List" subtitle="Original Series" items={getSeries()} />;
}
