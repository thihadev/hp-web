import type { BannerSlide, FAQItem, JobDetail, JobSummary, MediaItem } from "@/types/content";

export const site = {
  name: "HEY Play",
  description:
    "မြန်မာနိုင်ငံရှိ စိတ်ဝင်စားစရာအကောင်းဆုံး ဇာတ်လမ်းတွဲများ၊ ရုပ်ရှင်ကားများ၊ အားကစားလှုပ်ရှားမှုများကို Application, TV Channel တို့ဖြင့် ရသစုံလင်၊ အချိန်နေရာမရွေး ကြည့်ရှုခံစားနိုင်ဖို့ တင်ဆက်ပေးလျက်ရှိပါသည်။",
  email: "heyplaymyanmar@gmail.com",
  hotline: "09-XXXXXXXXX",
  social: {
    facebook: "https://www.facebook.com/HEYPlayMyanmar/",
    youtube: "https://www.youtube.com/@HEYPlayMyanmar",
    tiktok: "https://www.tiktok.com/@heyplaymyanmar",
    telegram : "https://t.me/HEYPlayMainChannel"
  }
} as const;

function resolveSiteUrl(): string {
  // Empty string env vars (common on Vercel when unset) must NOT pass through —
  // `new URL(path, "")` throws ERR_INVALID_URL and breaks the build.
  const explicit = (process.env.NEXT_PUBLIC_SITE_URL ?? "").trim();
  if (explicit) return explicit;
  const vercel = (process.env.VERCEL_URL ?? "").trim();
  if (vercel) return `https://${vercel}`;
  return "https://example.com";
}

export const siteUrl = resolveSiteUrl();

export const bannerSlides: BannerSlide[] = [
  {
    type: "sport",
    tag: "⚽ HEY PLAY SPORTS",
    title: "ခပ်မိုက်မိုက်ကြည့်",
    sub: "Myanmar Futsal League",
    ctaText: "Watch Live Match",
    ctaIcon: "ti-ball-football",
    ctaClass: "btn-sport-cta",
    ctaLink: "#",
    secondaryText: "View Schedule",
    secondaryIcon: "ti-calendar-event",
    secondaryLink: "#",
    img: "https://streamcoimg-a.akamaihd.net/cms/2025/8/0197d555-1250-4742-61d2-ef25bd273b0f.jpg?preferredFormat=image/webp&resize=2880px:*&quality=75"
  },
  {
    type: "series",
    tag: "🎬 HEY PLAY SERIES",
    title: "အမုန်းမြစ်",
    sub: "စိတ်တိုင်းကျကြည့်ဖို့ ဇာတ်ကားတွေရှိ YouTube မှာ အခမဲ့ ကြည့်",
    ctaText: "Watch Episode 1 Now",
    ctaIcon: "ti-brand-youtube",
    ctaClass: "btn-movie-cta",
    ctaLink: "#",
    secondaryText: "View Episode Guide",
    secondaryIcon: "ti-list-details",
    secondaryLink: "#",
    img: "https://www.heyplaymyanmar.com/assets/images/sliders/slider1.jpg"
  },
  {
    type: "app",
    tag: "📱 APPLICATION DOWNLOAD",
    title: "ရသစုံလင် ဇာတ်လမ်းကောင်းများစွာ HEY Play မှာ ကြည့်လိုက်ပါ",
    sub: "အကြိုက်ဆုံး ဇာတ်လမ်းကောင်းတွေကို အလွယ်ဆုံး အမြန်ဆုံး ကြည့်ရှုနိုင်ပါပြီ",
    ctaText: "Download Application",
    ctaIcon: "ti-download",
    ctaClass: "btn-app-cta",
    ctaLink: "#",
    secondaryText: "View Packages Info",
    secondaryIcon: "ti-tag",
    secondaryLink: "#",
    img: "https://images.unsplash.com/photo-1551650975-87deedd944c3?auto=format&fit=crop&w=1400&q=80"
  },
  {
    type: "tv",
    tag: "📺 LIVE BROADCAST SHOW",
    title: "Let's Meet 4PM Live Talkshow",
    sub: "တစ်နိုင်ငံလုံးအတွက် Digital Free to Air (UHF Channel 31, 554 MHz)",
    ctaText: "Tune In Live Show",
    ctaIcon: "ti-microphone",
    ctaClass: "btn-tv-cta",
    ctaLink: "#",
    secondaryText: "Schedule & Guests List",
    secondaryIcon: "ti-calendar-event",
    secondaryLink: "#",
    img: "https://images.unsplash.com/photo-1590602847861-f357a9332bbc?auto=format&fit=crop&w=1400&q=80"
  },
  {
    type: "movie",
    tag: "🎥 CINEMA MOVIE",
    title: "ကံကောင်း (Kan Kaung)",
    sub: "မြန်မာ့ရုပ်ရှင် Exclusive Blockbuster — Cinema တွင်ရုံတင်ခဲ့သော ဇာတ်ကားကို HEY Play တွင်သာ Stream ကြည့်ရှုနိုင်ပါပြီ။",
    ctaText: "Watch on Web",
    ctaIcon: "ti-brand-youtube",
    ctaClass: "btn-cinema-cta",
    ctaLink: "#",
    secondaryText: "Movie Detail",
    secondaryIcon: "ti-info-circle",
    secondaryLink: "#",
    img: "https://images.unsplash.com/photo-1517604931442-7e0c8ed2963c?auto=format&fit=crop&w=1400&q=80"
  }
];

export const seriesItems: MediaItem[] = [
  {
    slug: "yay-sat",
    title: "ရေစက်တို့သည်လည်း တခါတရံမဆုံစည်းသာ",
    subtitle: "Original Series",
    genre: "",
    badge: "ORIGINAL",
    image: "https://v2.heyplaymyanmar.com/api/proxy-file?filename=assets/images/item/landscape/webp/01K2RN1TB8R4C1BTSJE7JE56B9.jpg",
    href: "https://youtu.be/tOtH01QtBdI?si=hNpH9cJYpwMZz2jw"
  },
  {
    slug: "hl",
    title: "လှိုင်းလေကြားကပန်းရွှေကြာ",
    subtitle: "Original Series",
    genre: "",
    badge: "ORIGINAL",
    image: "https://v2.heyplaymyanmar.com/api/proxy-file?filename=assets/images/item/landscape/webp/01KB4YPYMSTP4SKN4D71FD1DYD.jpg",
    href: "https://youtu.be/Wi3Yw_dwNFI?si=VHGkHOaAx28ib7oL"
  },
  {
    slug: "myittar",
    title: "မေတ္တာလေညှင်း သင်းစေသား",
    subtitle: "Original Series",
    genre: "",
    badge: "ORIGINAL",
    image: "https://v2.heyplaymyanmar.com/api/proxy-file?filename=assets/images/item/landscape/webp/01KPZF6WP49B3Y1MJ36GPYAS41.jpg",
    href: "https://youtu.be/r6a1V15R3zo?si=eFheiG87-mycFjEk"
  },
  {
    slug: "lat-twel",
    title: "လက်တွဲဖော်",
    subtitle: "Original Series",
    genre: "",
    badge: "ORIGINAL",
    image: "https://v2.heyplaymyanmar.com/api/proxy-file?filename=assets/images/item/landscape/webp/01KT8Y0A3EH2RRG2X64P1S39MZ.jpg",
    href: "https://youtu.be/6POwK_UVIkA?si=qhfncTWhsQhbHAds"
  },
  {
    slug: "yin-hint",
    title: "ရင်နှင့်အမျှ",
    subtitle: "Original Series",
    genre: "",
    badge: "ORIGINAL",
    image: "https://v2.heyplaymyanmar.com/api/proxy-file?filename=assets/images/item/landscape/webp/01KDWYHJ7QCHF58RC8WPHHVDFG.jpg",
    href: "https://youtu.be/Hn-LwLTiqpc?si=eWOMY4y4xIzCKT5C"
  },
  {
    slug: "amone-myit",
    title: "အမုန်းမြစ်",
    subtitle: "Talk Show",
    genre: "",
    badge: "NEW EPISODES",
    image: "https://v2.heyplaymyanmar.com/api/proxy-file?filename=assets/images/item/landscape/webp/01K424ZQR1AVF0QFGVST9PFM5R.jpg",
    href: "https://youtu.be/v0Tf2bN2RF8?si=1MFAdlmLOfDCuQ_Y"
  },
    {
    slug: "kyin",
    title: "ကြင်ဖော်",
    subtitle: "Talk Show",
    genre: "",
    badge: "NEW EPISODES",
    image: "https://v2.heyplaymyanmar.com/api/proxy-file?filename=assets/images/item/landscape/webp/01K41WAFKMP76C51PKJPCS8R44.jpg",
    href: "https://youtu.be/26vptpVuiyY?si=Pr20REp0QxLFyqSD"
  },
    {
    slug: "pyout",
    title: "ပျောက်ဆုံးခြင်း၏ နောက်ကွယ်",
    subtitle: "Talk Show",
    genre: "",
    badge: "NEW EPISODES",
    image: "https://v2.heyplaymyanmar.com/api/proxy-file?filename=assets/images/item/landscape/webp/01K55V29ZXP7NJH9GJ9JVD1RSJ.jpg",
    href: "https://youtu.be/Y0b6UyLG-Qs?si=PIS9zZvwVAzFhYRd"
  },
    {
    slug: "sone-mhat",
    title: "ဆုံမှတ်",
    subtitle: "Talk Show",
    genre: "",
    badge: "NEW EPISODES",
    image: "https://v2.heyplaymyanmar.com/api/proxy-file?filename=assets/images/item/landscape/webp/01K6NKD0VT4TRX2S737HYM50MY.jpg",
    href: "https://youtu.be/9ZwgSP7bbUg?si=h0lWKirUyn70HKLg"
  },
    {
    slug: "nhint",
    title: "နင့်",
    subtitle: "Talk Show",
    genre: "",
    badge: "NEW EPISODES",
    image: "https://v2.heyplaymyanmar.com/api/proxy-file?filename=assets/images/item/landscape/webp/01K41SV41R0SPKSZFX4DHCECKX.jpg",
    href: "https://youtu.be/VC26hpMeN4I?si=U6os1aL-HqXH4YFy"
  },
    {
    slug: "yat-mat",
    title: "ရမ္မက်တိမ်တောင်",
    subtitle: "Talk Show",
    genre: "",
    badge: "NEW EPISODES",
    image: "https://v2.heyplaymyanmar.com/api/proxy-file?filename=assets/images/item/landscape/webp/01K58C0GM02VBK7S3B31CAW282.jpg",
    href: "https://youtu.be/c4PifZWdKTs?si=T_jzmVNkbwJUOVC4"
  },
    {
    slug: "toe-toe",
    title: "တိုးတိုးလေးချစ်မယ်",
    subtitle: "Talk Show",
    genre: "",
    badge: "NEW EPISODES",
    image: "https://v2.heyplaymyanmar.com/api/proxy-file?filename=assets/images/item/landscape/webp/01K8T648KQ4KT92SCGRT7VTWCV.jpg",
    href: "https://youtu.be/g72v3QOsqMA?si=xLz1HEN_wbkWbSRL"
  },
    {
    slug: "shal",
    title: "ရှယ်ပဲ",
    subtitle: "Talk Show",
    genre: "",
    badge: "NEW EPISODES",
    image: "https://v2.heyplaymyanmar.com/api/proxy-file?filename=assets/images/item/landscape/webp/01K2EN36YM6T0N1DHB3JJE95V5.jpg",
    href: "https://youtu.be/-m-DfVfTJ5M?si=h9fMZLpu7r9onGA6"
  }

];

export const movieItems: MediaItem[] = [
  {
    slug: "kan-kaung",
    title: "ကံကောင်း",
    subtitle: "Cinema Movie",
    genre: "Drama",
    badge: "BLOCKBUSTER",
    image: "https://cdn.mythichealer.com/HPWeb/Kan-Kaung.png",
    href: "https://youtu.be/r0vrFvKYwBQ?si=hcFNiLypoqpa8PWI"
  },
  // {
  //   slug: "toe-my",
  //   title: "သိုးမည်း",
  //   subtitle: "Cinema Movie",
  //   genre: "Crime Thriller",
  //   badge: "HOT",
  //   image: "https://v2.heyplaymyanmar.com/api/proxy-file?filename=",
  //   href: "/movies/toe-my"
  // },
  {
    slug: "henny-kal",
    title: "ဟန်နီကယ်",
    subtitle: "Cinema Movie",
    genre: "Comedy",
    badge: "FAMILY",
    image: "https://cdn.mythichealer.com/HPWeb/Honey-Kel.png",
    href: "https://youtu.be/st1FuDJ3_Hk?si=g-fsz7DJe2trr6DA"
  },
  {
    slug: "lar-call-thu",
    title: "လာခေါ်သူ",
    subtitle: "Cinema Movie",
    genre: "Mystery",
    badge: "4K",
    image: "https://cdn.mythichealer.com/HPWeb/The-Caller.png",
    href: "https://youtu.be/Jelp-o2TVfU?si=IVM7ImhB0mgsNouM"
  },
  {
    slug: "mg-sofia",
    title: "မောင့်ဆိုမီယာ",
    subtitle: "Exclusive Movie",
    genre: "Comedy",
    badge: "EXCLUSIVE",
    image: "https://cdn.mythichealer.com/HPWeb/Mg-Somia.png",
    href: "https://youtu.be/mK1SBBIWCNc?si=HVAECSXoQqWL8Z6r"
  },
  {
    slug: "nay-ma-win",
    title: "နေမဝင်ရွာ",
    subtitle: "Exclusive Movie",
    genre: "Mystery",
    badge: "EXCLUSIVE",
    image: "https://cdn.mythichealer.com/HPWeb/Nay-Ma-Win-Ywar.png",
    href: "https://youtu.be/_JxnL2OOOvA?si=PbuyMuP9HT9BCRVP"
  },
  {
    slug: "sugar-koko",
    title: "သကြားကိုကို",
    subtitle: "Exclusive Movie",
    genre: "Comedy",
    badge: "EXCLUSIVE",
    image: "https://cdn.mythichealer.com/HPWeb/Sugar-Ko-Ko.png",
    href: "https://youtu.be/5C5GPJT0WlU?si=Pb8XJc8Q6w9VuH0t"
  },
  {
    slug: "cho-chin",
    title: "ချိုချဥ်သူငယ်ချင်း",
    subtitle: "Exclusive Movie",
    genre: "Comedy",
    badge: "EXCLUSIVE",
    image: "https://cdn.mythichealer.com/HPWeb/Candy-Friends.png",
    href: "https://youtu.be/XM3Gx9sZckg?si=7iDFjPD0-heXb9rF"
  },
  // {
  //   slug: "yout-kyar",
  //   title: "ယောက်ျားကောင်း",
  //   subtitle: "Exclusive Movie",
  //   genre: "Mystery",
  //   badge: "EXCLUSIVE",
  //   image: "https://v2.heyplaymyanmar.com/api/proxy-file?filename=",
  //   href: "/movies/yout-kyar"
  // },
  {
    slug: "hta-min",
    title: "နို့ထမင်း",
    subtitle: "Exclusive Movie",
    genre: "Drama",
    badge: "TRENDING",
    image: "https://cdn.mythichealer.com/HPWeb/Milk-Rice.png",
    href: "https://youtu.be/TPB-EOH22yI?si=NFguS_VRwh42IQRs"
  },
];

export const faqItems: FAQItem[] = [
  {
    question: "HEY Play Application ကို ဘယ်လို Download ရမလဲ",
    answer:
      'အပေါ်ဆုံးရှိ App ရယူရန် ကိုနှိပ်ပြီး Android OS, iOS အလိုက် ရွေးချယ် Download နိုင်ပါသည်။'
  },
  {
    question: "VIP Content တွေကို ဘယ်လိုကြည့်ရမလဲ",
    answer:
      "HEY Play Application ထဲမှ VIP: Only on HEY Play တံဆိပ်ပါ ဇာတ်လမ်းတွဲ၊ ရုပ်ရှင်ကားများကို တစ်လလျှင် ၃၀၀၀ ကျပ်နှုန်းဖြင့် တဝကြီး ကြည့်ရှုနိုင်ပါသည်။"
  },
  {
    question: "VIP Plan ဖြစ်အောင် ဘယ်လိုဝယ်ယူရမလဲ",
    answer:
      "HEY Play Application ထဲရှိ Setting ထဲမှ Subscription Plans ထဲကိုဝင်ကာ Upgrade to VIP ကိုနှိပ်ပြီး ၁ရက်စာ၊ ၁ပတ်စာ၊ ၁လစာ စိတ်တိုင်းကျ ဝယ်ယူကြည့်ရှုနိုင်ပါတယ်။"
  },
  {
    question: "HEY Play ရဲ့ ဇာတ်လမ်းတွဲတွေကို ဘယ်မှာကြည့်ရှုနိုင်လဲ",
    answer:
      "HEY Play ကနေတင်ဆက်ပေးနေတဲ့ ဇာတ်လမ်းတွဲ၊ ရုပ်ရှင်ကားတွေကို HEY Play Application အပြင် HEY Play YouTube Channel မှာလည်း ကြည့်ရှုနိုင်ပါတယ်။ YouTube Channel ကနေဆိုရင် အခမဲ့ ကြည့်ရှုနိုင်မှာဖြစ်ပါတယ်။"
  },
  {
    question: "ဝေဖန်အကြံပြုဖို့ ဘယ်လိုဆက်သွယ်ရမလဲ",
    answer:
      "HEY Play Facebook Page ရဲ့ Message Box ကနေ ဆက်သွယ်ပြောကြားထားနိုင်ပြီး Email နဲ့ဆိုရင် heyplaymyanmar@gmail.com သို့လည်း mail ပေးပို့ ဆက်သွယ်နိုင်ပါတယ်။"
  }
];

export const jobs: JobSummary[] = [
  {
    slug: "video-editor-graphic-designer",
    title: "Video Editor & Graphic Designer",
    location: "Yangon",
    type: "Full-time",
    summary:
      "ဇာတ်လမ်းတွဲများ၊ Original ဗီဒီယိုများနှင့် သတင်းအစီအစဉ်များအတွက် ပရိုမိုရှင်းဒီဇိုင်းနှင့် ဗီဒီယိုတည်းဖြတ်မှုများကို အဆင့်မြင့် ဆောင်ရွက်နိုင်ရပါမည်။ Adobe Creative Cloud အသုံးပြုမှု ကျွမ်းကျင်ရမည်။"
  },
  {
    slug: "senior-nodejs-developer",
    title: "Senior Node.js Developer",
    location: "Remote / Hybrid",
    type: "Full-time",
    summary:
      "ဗီဒီယိုတိုက်ရိုက်ထုတ်လွှင့်မှု စနစ်နှင့် Database စီမံခန့်ခွဲမှုများကို ကျွမ်းကျင်စွာ တည်ဆောက်နိုင်သူ။ AWS, RESTful APIs နှင့် Microservices နည်းပညာများဖြင့် ၃ နှစ်ထက်မနည်း အတွေ့အကြုံရှိရမည်။"
  },
  {
    slug: "social-media-content-creator",
    title: "Social Media Content Creator",
    location: "Yangon",
    type: "Internship",
    summary:
      "Facebook၊ TikTok စသည့်ပလတ်ဖောင်းများတွင် ပရိသတ်စိတ်ဝင်စားမည့် အကြောင်းအရာများ ရေးသားဖန်တီးနိုင်ရမည်။ ရုပ်ရှင်နှင့် မီဒီယာပိုင်းကို ဝါသနာပါသူ ဖြစ်ရမည်။"
  }
];

export const jobDetails: Record<string, JobDetail> = {
  "video-editor-graphic-designer": {
    slug: "video-editor-graphic-designer",
    title: "Video Editor & Graphic Designer",
    location: "Yangon",
    type: "Full-time",
    department: "Creative Team",
    summary:
      "ဇာတ်လမ်းတွဲများ၊ Original ဗီဒီယိုများနှင့် သတင်းအစီအစဉ်များအတွက် ပရိုမိုရှင်းဒီဇိုင်းနှင့် ဗီဒီယိုတည်းဖြတ်မှုများကို အဆင့်မြင့် ဆောင်ရွက်နိုင်သူ။",
    postedAt: "Posted recently",
    overview: [
      "HEY Play ၏ အကြောင်းအရာများအတွက် ထုတ်လွှင့်မှုအသွင်အပြင်ကို ပိုမိုဆွဲဆောင်မှုရှိစေရန် motion graphics, promo videos, နှင့် design assets များကို တီထွင်ဖန်တီးမည့်သူကို ရှာဖွေနေပါသည်။",
      "Brand voice နှင့်အညီ ရုပ်သံ/ဒစ်ဂျစ်တယ် content များကို အချိန်မီ ပြင်ဆင်ပေးနိုင်ရမည်။"
    ],
    responsibilities: [
      "Social video, trailer, teaser, and content cutdown များကို edit လုပ်ရန်။",
      "Thumbnail, banner, social post, and on-air graphics များကို design လုပ်ရန်။",
      "Creative team နှင့် တိုင်ပင်ကာ campaign assets များကို deliver လုပ်ရန်။",
      "Color grading, audio syncing, and export optimization ကို စနစ်တကျ ပြုလုပ်ရန်။"
    ],
    requirements: [
      "Adobe Premiere Pro, After Effects, Photoshop, Illustrator ကို ကျွမ်းကျင်စွာ အသုံးပြုနိုင်သူ။",
      "Motion design နှင့် fast-paced editing workflow အတွေ့အကြုံရှိသူ။",
      "Media/entertainment content production experience ရှိသူကို ဦးစားပေးမည်။"
    ],
    perks: [
      {
        title: "Creative Freedom",
        description: "အဖွဲ့နှင့်အတူ သဘောတရားအသစ်များ စမ်းသပ်ဖန်တီးခွင့်ရှိသည်။",
        icon: "ti-palette"
      },
      {
        title: "Competitive Package",
        description: "အရည်အချင်းနှင့်အတွေ့အကြုံအလိုက် သင့်တင့်သောလစာနှင့် package။",
        icon: "ti-coin"
      }
    ]
  },
  "senior-nodejs-developer": {
    slug: "senior-nodejs-developer",
    title: "Senior Node.js Developer",
    location: "Remote / Hybrid",
    type: "Full-time",
    department: "Engineering Team",
    summary:
      "ဗီဒီယိုတိုက်ရိုက်ထုတ်လွှင့်မှု စနစ်နှင့် Database စီမံခန့်ခွဲမှုများကို ကျွမ်းကျင်စွာ တည်ဆောက်နိုင်သူ။",
    postedAt: "Posted recently",
    overview: [
      "HEY Play platform ၏ API, streaming orchestration, and content delivery workflows ကို တည်ဆောက်ထိန်းသိမ်းရန် အတွေ့အကြုံရှိသော Node.js engineer တစ်ဦးကို လိုအပ်နေပါသည်။",
      "Scalable architecture, caching, background jobs, and observability များကို ထည့်သွင်းစဉ်းစားပြီး product team နှင့်အတူ အလုပ်လုပ်ရမည်။"
    ],
    responsibilities: [
      "RESTful APIs and service boundaries ကို design/implement ပြုလုပ်ရန်။",
      "Streaming, auth, subscription, and content metadata flows ကို maintain လုပ်ရန်။",
      "Testing, logging, monitoring, and deployment hygiene ကို ထိန်းသိမ်းရန်။",
      "Frontend team နှင့်အတူ data contracts များကို coordinate လုပ်ရန်။"
    ],
    requirements: [
      "Node.js နှင့် TypeScript တွင် 3+ years experience ရှိသူ။",
      "PostgreSQL သို့မဟုတ် MongoDB နှင့် production experience ရှိသူ။",
      "AWS, Docker, CI/CD workflows နားလည်သူ။",
      "Solid principles and clean architecture အတွေ့အကြုံရှိသူကို ဦးစားပေးမည်။"
    ],
    perks: [
      {
        title: "Remote Friendly",
        description: "အလုပ်ပုံစံကို ရုံးနှင့်အိမ်မှ ပေါင်းစပ်နိုင်သည်။",
        icon: "ti-home"
      },
      {
        title: "Learning Budget",
        description: "နည်းပညာသင်တန်းနှင့် certification အတွက် ပံ့ပိုးမှုရှိသည်။",
        icon: "ti-school"
      }
    ]
  },
  "social-media-content-creator": {
    slug: "social-media-content-creator",
    title: "Social Media Content Creator",
    location: "Yangon",
    type: "Internship",
    department: "Marketing Team",
    summary:
      "Facebook၊ TikTok စသည့်ပလတ်ဖောင်းများတွင် ပရိသတ်စိတ်ဝင်စားမည့် အကြောင်းအရာများ ရေးသားဖန်တီးနိုင်သူ။",
    postedAt: "Posted recently",
    overview: [
      "HEY Play အတွက် campaign ideas, captions, short-form content, and community engagement assets များကို ဖန်တီးရန် internship role ဖြစ်သည်။",
      "Entertainment, fandom, and sports culture ကို နားလည်ပြီး platform trends နှင့်အညီ လျင်မြန်စွာ ပြန်လည်အသုံးချနိုင်ရမည်။"
    ],
    responsibilities: [
      "Daily content calendar နှင့် copywriting support ပေးရန်။",
      "Short-form video ideas နှင့် hook concepts များကို propose လုပ်ရန်။",
      "Social performance data များကို track ပြီး learnings ပြန်တင်ပြရန်။"
    ],
    requirements: [
      "Social media platforms အကြောင်းအရာရေးသားမှုတွင် စိတ်ဝင်စားမှုရှိသူ။",
      "Basic design or video editing knowledge ရှိပါက ဦးစားပေးမည်။",
      "Positive communication skills နှင့် teamwork spirit ရှိသူ။"
    ],
    perks: [
      {
        title: "Portfolio Building",
        description: "Real campaigns တွင် လုပ်ကိုင်ခွင့်ရပြီး portfolio တိုးတက်စေမည်။",
        icon: "ti-briefcase"
      },
      {
        title: "Mentorship",
        description: "Senior team members ထံမှ နေ့စဉ် feedback နှင့် guidance ရရှိမည်။",
        icon: "ti-users"
      }
    ]
  },
  "senior-ui-ux-designer": {
    slug: "senior-ui-ux-designer",
    title: "Senior UI/UX Designer (Media & Streaming)",
    location: "Yangon, Myanmar (Hybrid)",
    type: "Full-time",
    department: "Product Team",
    summary: "Senior UI/UX Designer role for HEY Play's web, mobile, and TV experiences.",
    postedAt: "Posted 2 days ago",
    overview: [
      "HEY Play Myanmar ၏ အသုံးပြုသူများအတွက် စိတ်လှုပ်ရှားဖွယ်ရာ အကောင်းဆုံး ဗီဒီယိုနှင့် အားကစားတိုက်ရိုက်ထုတ်လွှင့်မှု အတွေ့အကြုံကောင်းများ ပေးစွမ်းနိုင်ရန် ကျွန်ုပ်တို့၏ Product Team တွင် ပူးပေါင်းလုပ်ကိုင်ရန် Senior UI/UX Designer တစ်ဦးကို ရှာဖွေနေပါသည်။",
      "ဤရာထူးတွင် တာဝန်ထမ်းဆောင်မည့်သူသည် Mobile App (iOS / Android)၊ Web ပလတ်ဖောင်းနှင့် Smart TV screens များပေါ်တွင် အသုံးပြုရလွယ်ကူပြီး ဆွဲဆောင်မှုရှိသော interface ဒီဇိုင်းများကို တီထွင်ဖန်တီးကာ အသုံးပြုသူများ၏ Experience ပိုမိုကောင်းမွန်လာစေရန် ဦးဆောင်ပုံဖော်ရမည်ဖြစ်ပါသည်။"
    ],
    responsibilities: [
      "HEY Play App (Mobile, Web, Smart TV) တို့အတွက် User Journey, Wireframes, Mockups နှင့် High-fidelity Prototypes များကို ဖန်တီးရေးဆွဲရန်။",
      "အသုံးပြုသူများ၏ လိုအပ်ချက်နှင့် ပြဿနာများကို နားလည်နိုင်ရန် User Research များနှင့် A/B Testing များ ပြုလုပ်ရန်။",
      "Brand Guideline နှင့်အညီ တညီတညွတ်တည်းရှိသော Design Systems များကို ထိန်းသိမ်းပြီး အဆင့်မြှင့်တင်ရန်။",
      "Developer Team၊ Product Managers များနှင့် ပူးပေါင်းကာ ဒီဇိုင်းများကို လက်တွေ့စနစ်တကျ အကောင်အထည်ဖော်ရန်။",
      "Streaming ပလက်ဖောင်းပေါ်ရှိ UI/UX လိုအပ်ချက်များကို အမြဲလေ့လာသုံးသပ်ပြီး လိုအပ်သလို အဆင့်မြှင့်တင်မှုများ ပြုလုပ်ရန်။"
    ],
    requirements: [
      "UI/UX Design နယ်ပယ်တွင် အတွေ့အကြုံ အနည်းဆုံး ၃ နှစ်မှ ၅ နှစ်အထက်ရှိသူ။",
      "Figma, Adobe XD သို့မဟုတ် အခြား Design tools များကို ကျွမ်းကျင်စွာ အသုံးပြုနိုင်သူ။",
      "Mobile First design အယူအဆများနှင့် Responsive web design နည်းစနစ်များကို ကောင်းမွန်စွာ နားလည်သူ။",
      "Entertainment သို့မဟုတ် Media streaming အက်ပလီကေးရှင်းများ ရေးဆွဲဖူးသည့် အတွေ့အကြုံရှိပါက ဦးစားပေးစဉ်းစားမည်။",
      "လက်တွေ့လုပ်ငန်းခွင် လုပ်ဆောင်ခဲ့သော အကောင်းဆုံး UI/UX Design Portfolio တင်ပြနိုင်သူ ဖြစ်ရမည်။"
    ],
    perks: [
      {
        title: "Attractive Salary",
        description: "အရည်အချင်းပေါ်မူတည်၍ အပြိုင်အဆိုင်ရှိသော လစာနှုန်းထား။",
        icon: "ti-coin"
      },
      {
        title: "Hybrid Working Mode",
        description: "ရုံးတက်ရက်နှင့် အိမ်မှအလုပ်လုပ်ရက် (WFH) ပေါင်းစပ်ခွင့်။",
        icon: "ti-device-laptop"
      },
      {
        title: "Medical Benefit",
        description: "ကျန်းမာရေးစောင့်ရှောက်မှုနှင့် နှစ်စဉ် ဆေးကုသမှုအာမခံ။",
        icon: "ti-heart-handshake"
      },
      {
        title: "Career Growth & Courses",
        description: "နိုင်ငံတကာ ဒီဇိုင်းသင်တန်းများနှင့် Skill-up ဖြစ်မည့် အခွင့်အလမ်းများ။",
        icon: "ti-sparkles"
      }
    ]
  }
};
