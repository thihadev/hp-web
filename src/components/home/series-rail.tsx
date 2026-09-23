"use client";

import type { MediaItem } from "@/types/content";
import { Section } from "./ui/section";
import { motion } from "framer-motion";
import { useRef } from "react";

type SeriesRailProps = {
  seriesItems: MediaItem[];
};

export function SeriesRail({ seriesItems }: SeriesRailProps) {
  const trackRef = useRef<HTMLDivElement>(null);

  const scrollRail = (dir: 1 | -1) => {
    trackRef.current?.scrollBy({ left: dir * 500, behavior: "smooth" });
  };

  return (
    <Section title="Collaborated Series">
      <div className="relative">
        {/* Edge fades — hint there's more to scroll */}
        <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-10 bg-gradient-to-r from-base to-transparent" />
        <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-10 bg-gradient-to-l from-base to-transparent" />

        <div ref={trackRef} className="hide-scrollbar flex snap-x gap-3 overflow-x-auto scroll-smooth px-10 pb-6 pt-3 sm:gap-4">
          {seriesItems.map((item) => (
            <SeriesCard key={item.slug} item={item} />
          ))}
        </div>

        {/* Scroll arrows — desktop */}
        <button
          onClick={() => scrollRail(-1)}
          aria-label="Scroll series left"
          className="absolute left-0 top-1/2 z-20 hidden h-11 w-11 -translate-y-1/2 place-items-center rounded-full border border-ink/10 bg-base/80 text-ink shadow-xl backdrop-blur-md transition-all hover:scale-105 hover:border-[#E91E8C]/60 hover:text-[#E91E8C] active:scale-95 sm:grid"
        >
          <i className="ti ti-chevron-left text-xl" />
        </button>
        <button
          onClick={() => scrollRail(1)}
          aria-label="Scroll series right"
          className="absolute right-0 top-1/2 z-20 hidden h-11 w-11 -translate-y-1/2 place-items-center rounded-full border border-ink/10 bg-base/80 text-ink shadow-xl backdrop-blur-md transition-all hover:scale-105 hover:border-[#E91E8C]/60 hover:text-[#E91E8C] active:scale-95 sm:grid"
        >
          <i className="ti ti-chevron-right text-xl" />
        </button>
      </div>
    </Section>
  );
}

function SeriesCard({ item }: { item: MediaItem }) {
  return (
    <motion.a
      href={item.href} 
      target="_blank"
      rel="noopener noreferrer"
      whileHover="hover"
      initial="initial"
      // 16:9 Aspect Ratio (Perfect for YouTube Thumbnails)
      className="group relative block h-[169px] w-[300px] shrink-0 snap-start cursor-pointer overflow-hidden rounded-xl bg-[#0a0a0a] shadow-lg transition-all hover:border-[#E91E8C]/60 hover:shadow-2xl hover:shadow-[#E91E8C]/20 sm:h-[270px] sm:w-[480px]"
    >
      {/* Thumbnail Image */}
      <motion.img
        variants={{
          initial: { scale: 1 },
          hover: { scale: 1.08, transition: { duration: 0.5, ease: "easeOut" } },
        }}
        src={item.image}
        alt={item.title || "Series Video"}
        className="h-full w-full object-cover"
      />

      {/* Dim Overlay for focus */}
      <motion.div
        variants={{
          initial: { opacity: 0 },
          hover: { opacity: 1 },
        }}
        className="absolute inset-0 bg-black/40 backdrop-blur-[1px] transition-all duration-300"
      />

      {/* Centered Premium Play Button */}
      <div className="absolute inset-0 flex items-center justify-center">
        <motion.div
          variants={{
            initial: { scale: 0.8, opacity: 0 },
            hover: { scale: 1, opacity: 1, transition: { type: "spring", stiffness: 200, damping: 15 } },
          }}
          className="flex h-12 w-12 items-center justify-center rounded-full border border-white/40 bg-white/20 pl-1 text-white backdrop-blur-md transition-all group-hover:bg-[#ff0000] group-hover:border-[#ff0000] group-hover:shadow-[0_0_30px_rgba(255,0,0,0.4)] sm:h-14 sm:w-14"
        >
          <i className="ti ti-player-play text-xl sm:text-2xl" />
        </motion.div>
      </div>

      {/* Optional: Very subtle title gradient at the bottom so it doesn't feel too empty */}
      <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-black/80 to-transparent opacity-80" />
      <div className="absolute bottom-2.5 left-3.5 right-3.5 z-10">
        <motion.div
          variants={{
            initial: { y: 10, opacity: 0 },
            hover: { y: 0, opacity: 1, transition: { duration: 0.3 } },
          }}
        >
          <h3 className="truncate text-[12px] font-bold text-white sm:text-[13px]">
            {item.title}
          </h3>
        </motion.div>
      </div>
    </motion.a>
  );
}
