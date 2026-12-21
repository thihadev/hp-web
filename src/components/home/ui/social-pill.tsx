import type { SocialItem } from "@/types/content";

type SocialPillProps = {
  sm: SocialItem;
  variant?: "solid" | "ghost";
  index?: number;
};

export function SocialPill({ sm, variant = "solid", index = 0 }: SocialPillProps) {
  const isGhost = variant === "ghost";
  return (
    <div
      className={`group flex shrink-0 items-center gap-2.5 rounded-full border px-4 py-2.5 backdrop-blur-sm transition-all duration-300 hover:-translate-y-1 hover:scale-[1.05] active:scale-95 active:translate-y-0 ${
        isGhost
          ? "border-ink/10 bg-ink/[0.02]"
          : "border-ink/10 bg-ink/[0.04]"
      }`}
    >
      <span
        className="flex h-8 w-8 animate-social-float items-center justify-center rounded-full transition-all group-hover:animate-glow-pulse group-hover:scale-110"
        style={{ backgroundColor: `${sm.color}22`, color: sm.color, boxShadow: `0 0 12px ${sm.color}55`, animationDelay: `${(index % 5) * 0.4}s` }}
      >
        <i className={`ti ${sm.icon} text-[17px]`} />
      </span>
      <span
        className="text-[14px] font-extrabold tracking-tight text-ink sm:text-[15px]"
        style={isGhost ? { color: sm.color } : undefined}
      >
        {sm.label}
      </span>
    </div>
  );
}
