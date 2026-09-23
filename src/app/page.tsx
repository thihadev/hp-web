import { HomePage } from "@/components/home/home-page";
import { getHomeContent } from "@/lib/repositories/site-repository";
import { createMetadata } from "@/lib/seo";

export const metadata = createMetadata({
  title: "HEY Play Myanmar - ဖျော်ဖြေမှုရသစုံပေး",
  description: "Home page for HEY Play with original content, live sports, TV, and FAQs.",
  path: "/"
});

export default function Page() {
  const { bannerSlides, seriesItems, movieItems } = getHomeContent();
  return <HomePage bannerSlides={bannerSlides} seriesItems={seriesItems} movieItems={movieItems} />;
}
