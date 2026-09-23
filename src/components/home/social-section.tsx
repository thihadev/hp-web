import { socialItems } from "@/content/home";
import { SocialPill } from "./ui/social-pill";

// Repeat items so ONE group is wider than any viewport.
// The track holds 2 identical groups and scrolls exactly -50%,
// so the loop restarts seamlessly with no empty gap.
const LOOP_ITEMS = [...socialItems, ...socialItems, ...socialItems, ...socialItems];

export function SocialSection() {
  return (
    <section className="relative overflow-hidden py-3 sm:py-4">
      <div className="pointer-events-none absolute inset-0" />
      <div className="container-shell relative">
        <div className="relative">
          {/* Edge fades — slimmer on mobile */}
          <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-10 bg-gradient-to-r from-base to-transparent sm:w-24" />
          <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-10 bg-gradient-to-l from-base to-transparent sm:w-24" />

          <div className="space-y-4">
            <div className="overflow-hidden">
              <div className="social-marquee-track flex w-max items-center py-2 hover:[animation-play-state:paused]">
                {[0, 1].map((groupIndex) => (
                  <div key={groupIndex} className="social-marquee-group flex shrink-0 items-center gap-3 pr-3 sm:gap-4 sm:pr-4" aria-hidden={groupIndex === 1}>
                    {LOOP_ITEMS.map((sm, index) => (
                      <SocialPill key={`${sm.label}-${groupIndex}-${index}`} sm={sm} index={index} />
                    ))}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
