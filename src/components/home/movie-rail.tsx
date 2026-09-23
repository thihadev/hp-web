"use client";

import type { MediaItem } from "@/types/content";
import { Section } from "./ui/section";
import { motion } from "framer-motion";

type MovieRailProps = {
  movieItems: MediaItem[];
};

export function MovieRail({ movieItems }: MovieRailProps) {
  return (
    <Section title="Original Films">
      <div className="hide-scrollbar flex gap-3 overflow-x-auto pb-6 pt-3 sm:gap-4">
        {movieItems.map((item) => (
          <MovieCard key={item.slug} item={item} />
        ))}
      </div>
    </Section>
  );
}

function MovieCard({ item }: { item: MediaItem }) {
  return (
    <motion.a
      href={item.href || "#"}
      target="_blank"
      rel="noopener noreferrer"
      whileHover="hover"
      initial="initial"
      aria-label={item.title || "Movie poster"}
      // Poster ratio (2:3) - industry standard for movie posters
      className="group relative block h-[250px] w-[190px] shrink-0 cursor-pointer overflow-hidden rounded-xl bg-[#0a0a0a] shadow-lg transition-all hover:border-[#E91E8C]/60 hover:shadow-2xl hover:shadow-[#E91E8C]/20 sm:h-[255px] sm:w-[190px]"
    >
      {/* Poster Image */}
      <motion.img
        variants={{
          initial: { scale: 1 },
          hover: { scale: 1.07, transition: { duration: 0.4, ease: "easeOut" } },
        }}
        src={item.image}
        alt={item.title || "Movie poster"}
        className="h-full w-full object-cover"
      />

      {/* Persistent dark bottom gradient */}
      <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-black via-black/50 to-transparent" />

      {/* Hover overlay */}
      <motion.div
        variants={{
          initial: { opacity: 0 },
          hover: { opacity: 1 },
        }}
        className="absolute inset-0 bg-black/40 backdrop-blur-[1px]"
      />

      {/* Centered Play button on hover */}
      <div className="absolute inset-0 flex items-center justify-center">
        <motion.div
          variants={{
            initial: { scale: 0.6, opacity: 0 },
            hover: { scale: 1, opacity: 1, transition: { type: "spring", stiffness: 250, damping: 15 } },
          }}
          className="flex h-11 w-11 items-center justify-center rounded-full bg-white/20 pl-1 text-white shadow-[0_0_20px_rgba(255,255,255,0.15)] backdrop-blur-md group-hover:bg-white/30"
        >
          <i className="ti ti-player-play text-xl" />
        </motion.div>
      </div>

      {/* Title and meta slide up on hover */}
      <div className="absolute inset-x-0 bottom-0 p-2.5">
        <motion.div
          variants={{
            initial: { y: 8, opacity: 0.85 },
            hover: { y: 0, opacity: 1 },
          }}
        >
          {item.genre && (
            <span className="mb-1 inline-block rounded-[4px] bg-[#E91E8C]/80 px-1.5 py-0.5 text-[8.5px] font-bold uppercase tracking-wider text-white">
              {item.genre}
            </span>
          )}
        </motion.div>
      </div>
    </motion.a>
  );
}