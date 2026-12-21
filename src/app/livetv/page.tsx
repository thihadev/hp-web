import { LivePlayer } from "@/components/player/live-player";
import { createMetadata } from "@/lib/seo";

export const metadata = createMetadata({
  title: "TV Channel | HEY Play",
  description:
    "HEY Play ၏ တိုက်ရိုက်ထုတ်လွှင့်မှု (TV Channel) အစီအစဉ်များကို အချိန်နေရာမရွေး ကြည့်ရှုခံစားလိုက်ပါ။",
  path: "/livetv",
});

const DEFAULT_STREAM_URL =
  process.env.NEXT_PUBLIC_LIVETV_STREAM_URL?.trim() ||
  "https://test-streams.mux.dev/x36xhzz/x36xhzz.m3u8";

export default function LiveTvPage() {
  return (
    <main className="bg-base py-6 sm:py-8">
      <div className="container-shell space-y-5">
        <LivePlayer src={DEFAULT_STREAM_URL} title="HEY Play Live TV" />

        <div className="space-y-2.5 rounded-2xl border border-ink/10 bg-panel p-5 sm:p-6">


          <h1 className="text-[20px] font-extrabold tracking-tight text-ink sm:text-[24px]">
            HEY Play
          </h1>

          <p className="text-[14px] leading-relaxed text-ink/70">
            မြန်မာနိုင်ငံရှိ စိတ်ဝင်စားစရာအကောင်းဆုံး ဇာတ်လမ်းတွဲများ၊ အားကစားလှုပ်ရှားမှုများနှင့် တိုက်ရိုက်အစီအစဉ်ကောင်းများကို HEY Play TV Channel မှတဆင့် ၂၄ နာရီ တိုက်ရိုက်ကြည့်ရှုနိုင်ပါသည်။
          </p>
        </div>
      </div>
    </main>
  );
}
