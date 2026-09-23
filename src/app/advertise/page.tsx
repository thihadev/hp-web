import { createMetadata } from "@/lib/seo";

export const metadata = createMetadata({
  title: "Advertise with Us - HEY Play Myanmar",
  description:
    "မြန်မာနိုင်ငံ၏ ထိပ်တန်း ဒစ်ဂျစ်တယ်ဖျော်ဖြေရေးပလက်ဖောင်းတွင် ကြော်ငြာထည့်သွင်းပြီး ပရိသတ်သန်းပေါင်းများစွာထံ ရောက်ရှိလိုက်ပါ။",
  path: "/advertise",
});

const achievements = [
  { metric: "Milestone", label: "သုံးနှစ်ဆက်တိုက် ရသစုံလင်စွာ ဖျော်ဖြေပေးနိုင်မှု" },
  { metric: "Content Variety", label: "စုံလင်သော Entertainment, LIVE, Show, Sports အခန်းကဏ္ဍများ" },
  { metric: "2.6B+", label: "Total Video Views" },
  { metric: "55+", label: "Total Series" },
];

const platforms = [
  {
    name: "Facebook",
    icon: "ti-brand-facebook",
    color: "hover:bg-[#1877F2]",
    items: [
      "10sec TVC and Crawler",
      "Video View: Minimum KPI 80K",
    ],
  },
  {
    name: "TikTok",
    icon: "ti-brand-tiktok",
    color: "hover:bg-[#25F4EE]",
    items: [
      "10sec TVC and Crawler",
      "Advertise on 1 and get on 3 TikTok pages",
      "Video View: Minimum KPI 80K",
    ],
  },
  {
    name: "YouTube",
    icon: "ti-brand-youtube",
    color: "hover:bg-[#FF0000]",
    items: [
      "Only Crawler",
      "Video View: Minimum KPI 500K",
    ],
  },
  {
    name: "Application",
    icon: "ti-device-mobile",
    color: "hover:bg-accent-500",
    items: [
      "Home Banners (2 options)",
      "Series/Movie Banner",
    ],
  },
  {
    name: "TV Channel",
    icon: "ti-device-tv",
    color: "hover:bg-[#FF6B00]",
    items: [
      "10sec on International & Local Series/Movie",
      "Sports Program",
    ],
  },
];

const partners = [
  "Partner Logo",
  "Partner Logo",
  "Partner Logo",
  "Partner Logo",
  "Partner Logo",
  "Partner Logo",
];

const steps = [
  {
    step: "01",
    title: "Meeting",
    titleMy: "တွေ့ဆုံဆွေးနွေးခြင်း",
    desc: "သင့်လုပ်ငန်းလိုအပ်ချက်များကို နားလည်ရန် ပထမဆုံး တွေ့ဆုံဆွေးနွေးပါမည်။",
  },
  {
    step: "02",
    title: "Customized Package",
    titleMy: "ကြော်ငြာပက်ကေ့ချ် ဖန်တီးပေးခြင်း",
    desc: "သင့်လိုအပ်ချက်နှင့် ဘတ်ဂျက်နှင့်ကိုက်ညီမည့် စိတ်ကြိုက်ကြော်ငြာပက်ကေ့ချ်ကို ဖန်တီးပေးပါမည်။",
  },
  {
    step: "03",
    title: "Launch",
    titleMy: "ကြော်ငြာစတင်ထည့်သွင်းခြင်း",
    desc: "Advertising Material များ ၄ ရက်ကြိုပေးပြီး သတ်မှတ်ချိန်အတိုင်း ကြော်ငြာထည့်သွင်းပေးပါမည်။",
  },
];

export default function AdvertisePage() {
  return (
    <main className="overflow-x-hidden">
      <header className="page-hero">
        <span className="mb-2.5 block text-[10px] font-bold uppercase tracking-widest text-accent-500">
          ADVERTISE WITH US
        </span>
        <h1>
          ကြော်ငြာထည့်သွင်းရန်
        </h1>
        <p>
          မြန်မာနိုင်ငံ၏ ထိပ်တန်း ဒစ်ဂျစ်တယ်ဖျော်ဖြေရေးပလက်ဖောင်းတွင်
          ပရိသတ်သန်းပေါင်းများစွာထံ သင့်အမှတ်တံဆိပ်ကို ရောက်ရှိစေလိုက်ပါ။
        </p>
      </header>

      <section className="container-shell py-8 sm:py-10">
        <span className="mb-2 block text-center text-[10px] font-bold uppercase tracking-widest text-accent-500">
          OUR ACHIEVEMENTS
        </span>
        <h2 className="mb-6 text-center text-[19px] font-bold sm:mb-8 sm:text-[21px]">
          ကျွန်ုပ်တို့၏ အောင်မြင်မှုများ
        </h2>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {achievements.map((a) => (
            <div
              key={a.label}
              className="rounded-2xl border border-ink/10 bg-panel p-5 text-center"
            >
              <div className="text-[18px] font-black text-accent-500">
                {a.metric}
              </div>
              <div className="mt-1 text-[13px] leading-relaxed text-ink/60">
                {a.label}
              </div>
            </div>
          ))}
        </div>

        <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-3">
          <div className="rounded-2xl border border-ink/10 bg-panel p-5 text-center">
            <div className="mb-1.5 text-[24px] font-black text-accent-500">
              1.4M+
            </div>
            <div className="text-[13px] text-ink/60">Facebook Followers</div>
          </div>
          <div className="rounded-2xl border border-ink/10 bg-panel p-5 text-center">
            <div className="mb-1.5 text-[24px] font-black text-accent-500">
              2.1M+
            </div>
            <div className="text-[13px] text-ink/60">YouTube Subscribers</div>
          </div>
          <div className="rounded-2xl border border-ink/10 bg-panel p-5 text-center">
            <div className="mb-1.5 text-[24px] font-black text-accent-500">
              4.1M+
            </div>
            <div className="text-[13px] text-ink/60">TikTok Followers</div>
          </div>
        </div>
      </section>

      <section className="container-shell py-8 sm:py-10">
        <span className="mb-2 block text-center text-[10px] font-bold uppercase tracking-widest text-accent-500">
          OUR BELOVED PARTNERS
        </span>
        <h2 className="mb-8 text-center text-[19px] font-bold sm:text-[21px]">
          လက်တွဲလုပ်ကိုင်နေသော Brand များ
        </h2>

        {/* Any count looks good: centered flex-wrap, last row auto-centers */}
        <div className="flex flex-wrap items-stretch justify-center gap-3 sm:gap-4">
          {partners.map((name, i) => (
            <div
              key={`${name}-${i}`}
              className="flex h-14 w-[calc(50%-6px)] items-center justify-center rounded-xl border border-ink/10 bg-ink/[0.03] px-4 text-center text-[12px] font-semibold text-ink/40 grayscale transition-all hover:-translate-y-0.5 hover:border-[#E91E8C]/40 hover:text-ink hover:shadow-lg hover:shadow-[#E91E8C]/10 hover:grayscale-0 min-[480px]:w-44 sm:h-16"
            >
              {name}
            </div>
          ))}
        </div>
      </section>

      <section className="container-shell py-8 sm:py-10">
        <span className="mb-2 block text-center text-[10px] font-bold uppercase tracking-widest text-accent-500">
          ADVERTISING OPPORTUNITIES
        </span>
        <h2 className="mb-3 text-center text-[19px] font-bold sm:text-[21px]">
          ကြော်ငြာနိုင်မည့် အခွင့်အလမ်းများ
        </h2>
        <p className="mb-8 text-center text-[13.5px] text-ink/65">
          Also provide performance reports for Advertised Videos.
        </p>

        <div className="grid grid-cols-1 gap-4 sm:gap-5 md:grid-cols-2 lg:grid-cols-3">
          {platforms.map((p) => (
            <div
              key={p.name}
              className="group rounded-2xl border border-ink/10 bg-panel p-6 transition-all hover:-translate-y-1 hover:border-accent-500/40"
            >
              <div
                className={`mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-ink/5 text-xl text-ink/70 transition-all group-hover:bg-[#E91E8C] group-hover:text-white ${p.color}`}
              >
                <i className={`ti ${p.icon}`} />
              </div>
              <h3 className="mb-3 text-[15px] font-bold">{p.name}</h3>
              <ul className="space-y-2">
                {p.items.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2 text-[13px] text-ink/65"
                  >
                    <i className="ti ti-check mt-0.5 text-accent-500" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      <section className="container-shell py-8 sm:py-10">
        <span className="mb-2 block text-center text-[10px] font-bold uppercase tracking-widest text-accent-500">
          OUR PROCESS
        </span>
        <h2 className="mb-3 text-center text-[19px] font-bold sm:text-[21px]">
          ကြော်ငြာထည့်သွင်းခြင်း လုပ်ငန်းစဉ်
        </h2>
        <p className="mb-8 text-center text-[13.5px] text-ink/65">
          step by step ၃ဆင့်ဖြင့် လွယ်ကူရှင်းလင်းစွာ
        </p>

        <div className="grid grid-cols-1 gap-4 sm:gap-5 md:grid-cols-3">
          {steps.map((s, i) => (
            <div
              key={s.step}
              className="relative rounded-2xl border border-ink/10 bg-panel p-6 sm:p-7"
            >
              <span className="absolute right-4 top-4 text-[40px] font-black text-ink/5">
                {s.step}
              </span>
              <div className="mb-3.5 flex h-12 w-12 items-center justify-center rounded-xl bg-accent-500/10 text-xl font-black text-accent-500">
                {s.step}
              </div>
              <h3 className="mb-1 text-[15px] font-bold">{s.title}</h3>
              <p className="mb-2.5 text-[13px] leading-relaxed text-accent-500/80">
                {s.titleMy}
              </p>
              <p className="text-[13px] leading-relaxed text-ink/65">
                {s.desc}
              </p>
              {i < steps.length - 1 && (
                <div className="absolute right-[-12px] top-1/2 hidden -translate-y-1/2 text-2xl text-ink/20 md:block">
                  <i className="ti ti-chevron-right" />
                </div>
              )}
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}
