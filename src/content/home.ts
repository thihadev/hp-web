import type { AppFeature, ChartItem, LivestreamCard, SocialItem, TvFilter } from "@/types/content";

// ─── Ticker ────────────────────────────────────────────────────────────────
export const bannerTicker: string[] = [
  "📺 Let's Meet 4PM Celebrity Talkshow goes live in 2 hours!"
];

// ─── Social Platforms ──────────────────────────────────────────────────────
export const socialItems: SocialItem[] = [
  { icon: "ti-brand-facebook", color: "#1877F2", label: "Facebook" },
  { icon: "ti-brand-youtube", color: "#FF0000", label: "YouTube" },
  { icon: "ti-brand-tiktok", color: "#25F4EE", label: "TikTok" },
  { icon: "ti-brand-telegram", color: "#27A7E7", label: "Telegram" },
  { icon: "ti-device-tv", color: "#00F2FE", label: "Smart TV" }
];

// ─── Broadcast & Livestream Cards ──────────────────────────────────────────
export const livestreamCards: LivestreamCard[] = [
  {
    title: "Amma နဲ့ ဆုံကြတဲ့ 🔴 Let's Meet 4PM",
    sub: "🎮Commentator, Panelist, Host အဖြစ် Myanmar Esports လောကမှာ အတွေ့အကြုံအများကြီးရှိခဲ့တဲ့ Amma နဲ့ စကားတွေပြောကြမယ်။",
    tag: "28 Aug 2026 4:00 PM",
    tagBg: "bg-[#FFA700]",
    icon: "ti-microphone",
    from: "#230533",
    to: "#E91E8C",
    category: "lets-meet-4pm",
    href: "https://www.youtube.com/live/pbXRPlsIDy8?si=0-6G8QVZDijlm1vz"
  },
  {
    title: "Let's Meet 4PM — Highlight Reel",
    sub: "ကျော်ကြားသူများ၏ အကောင်းဆုံး မှတ်တမ်းများ",
    tag: "REPLAY",
    tagBg: "bg-[#FFA700]",
    icon: "ti-player-play",
    from: "#3a0a20",
    to: "#c0145a",
    category: "lets-meet-4pm",
    href: "https://www.youtube.com/@HEYPlayMyanmar"
  },
  {
    title: "Let's Meet 4PM — Special Guest",
    sub: "ထူးခြားသော ဧည့်သည်တော်နှင့် Live Q&A",
    tag: "SPECIAL",
    tagBg: "bg-[#E91E8C]",
    icon: "ti-star",
    from: "#1a0530",
    to: "#8e0d5a",
    category: "lets-meet-4pm",
    href: "https://www.facebook.com/HEYPlayMyanmar"
  },
  // Premier League
  {
    title: "Premier League — Man Utd vs Arsenal",
    sub: "တနင်္ဂနွေ ညနေ ၇:၄၅",
    tag: "LIVE MATCH",
    tagBg: "bg-[#E91E8C]",
    icon: "ti-ball-football",
    from: "#051e12",
    to: "#11894d",
    category: "hp-sport",
    href: "https://www.youtube.com/@HEYPlayMyanmar"
  },
  {
    title: "Premier League Preview Show",
    sub: "ပွဲမတိုင်မီ သုံးသပ်ချက်",
    tag: "PRE-MATCH",
    tagBg: "bg-[#0D2B8E]",
    icon: "ti-analyze",
    from: "#051020",
    to: "#0a3060",
    category: "hp-sport",
    href: "https://www.youtube.com/@HEYPlayMyanmar"
  },

];

export const tvChannelFilters: TvFilter[] = [
  { key: "all",           label: "All Programs"    },
  { key: "lets-meet-4pm", label: "Let’s Meet 4PM LIVE Talkshow"  },
  { key: "hp-sport",     label: "HEY Play Sports"    },
  { key: "programs",      label: "ကြည့်ရှုစရာ Program များ" }
];

// ─── Weekly Chart ──────────────────────────────────────────────────────────
export const weeklyChartItems: ChartItem[] = [
  { rank: 1, title: "မိုးကွယ်တဲ့ဆောင်း", subtitle: "Original Series", icon: "ti-movie", color: "#e91e8c" },
  { rank: 2, title: "Premier League Live", subtitle: "Sports Live", icon: "ti-ball-football", color: "#4facfe" },
  { rank: 3, title: "Let's Meet 4PM", subtitle: "Talkshow", icon: "ti-microphone", color: "#ff6b00" },
  { rank: 4, title: "Born To Be One", subtitle: "Original Series", icon: "ti-device-tv", color: "#e91e8c" },
  { rank: 5, title: "ညောင်", subtitle: "Cinema Movie", icon: "ti-ticket", color: "#ffd600" },
  { rank: 6, title: "ကိုရီးယား Drama စီးရီး", subtitle: "Collaborated", icon: "ti-brand-youtube", color: "#39ff14" }
];

// ─── App Download Section ──────────────────────────────────────────────────
export const appFeatures: AppFeature[] = [
  { icon: "ti-video", label: "HD Support" },
  { icon: "ti-devices", label: "Devices ၄ ခုအထိ" },
  { icon: "ti-tag", label: "သက်သာသော Packages" }
];

export const storeButtons = [
  { store: "App Store", os: "iOS Scan Download" },
  { store: "Play Store", os: "Android Scan QR" }
] as const;

// ─── TV / Smart TV Section ─────────────────────────────────────────────────
export const tvDevices = [
  { link: "https://www.facebook.com/HEYPlayMyanmar", icon: "ti-device-mobile", color: "#E91E8C", label: "HEY Play App" },
  { link: "https://www.youtube.com/@HEYPlayMyanmar", icon: "ti-device-tv-old", color: "#00F2FE", label: "Smart TV Channel" }
] as const;

// ─── FAQ Support Contacts ──────────────────────────────────────────────────
export const contactItems = [
  {
    href: "mailto:heyplaymyanmar@gmail.com",
    icon: "ti-mail",
    accentBg: "bg-[#E91E8C]/15",
    accentText: "text-[#E91E8C]",
    label: "Email us",
    value: "heyplaymyanmar@gmail.com"
  },
  {
    href: undefined,
    icon: "ti-messages",
    accentBg: "bg-[#39ff14]/15",
    accentText: "text-[#149a00] dark:text-[#39ff14]",
    label: "Live chat",
    value: "In-app support · Mon–Sun"
  }
] as const;
