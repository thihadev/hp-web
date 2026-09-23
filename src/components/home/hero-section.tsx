"use client";

import { useEffect, useState } from "react";
import type { BannerSlide } from "@/types/content";
import { AnimatePresence, motion } from "framer-motion";

type HeroSectionProps = {
  bannerSlides: BannerSlide[];
};

// 8 seconds is optimal for reading TV/Movie descriptions and feeling cinematic
const SLIDE_DURATION = 8000; 

export function HeroSection({ bannerSlides }: HeroSectionProps) {
  const [[page, direction], setPage] = useState([0, 0]);

  const slideIndex = Math.abs(page % bannerSlides.length);
  const activeSlide = bannerSlides[slideIndex];

  const paginate = (newDirection: number) => {
    setPage([page + newDirection, newDirection]);
  };

  useEffect(() => {
    const timer = window.setInterval(() => {
      paginate(1);
    }, SLIDE_DURATION);
    return () => window.clearInterval(timer);
  }, [page, bannerSlides.length]);

  // Cinematic Background: Crossfade + Slow Zoom (Ken Burns)
  const bgVariants: any = {
    enter: { opacity: 0, scale: 1.05 },
    center: { 
      opacity: 1, 
      scale: 1,
      transition: { 
        opacity: { duration: 1.2, ease: "easeInOut" },
        scale: { duration: SLIDE_DURATION / 1000, ease: "linear" }
      }
    },
    exit: { 
      opacity: 0,
      transition: { duration: 1.2, ease: "easeInOut" }
    },
  };

  // Staggered Text Reveal
  const contentVariants: any = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.3,
      },
    },
    exit: {
      opacity: 0,
      transition: { duration: 0.4 },
    }
  };

  // Each text element slides up gently
  const itemVariants: any = {
    hidden: { opacity: 0, y: 30 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] } // Custom easing for premium feel
    },
  };

  return (
    <section className="relative w-full overflow-hidden bg-base text-ink sm:flex sm:min-h-[600px] sm:items-center sm:bg-black sm:py-16 sm:text-white lg:min-h-[72vh]">
      {/* Banner Image — top 16:9 block on mobile, full-bleed bg on desktop */}
      <div className="relative h-[210px] w-full overflow-hidden min-[480px]:h-[260px] sm:absolute sm:inset-0 sm:h-auto">
        <AnimatePresence initial={false}>
          <motion.div
            key={page}
            variants={bgVariants}
            initial="enter"
            animate="center"
            exit="exit"
            className="absolute inset-0 z-0"
          >
            <img
              src={activeSlide.img}
              alt={activeSlide.title}
              className="h-full w-full object-cover object-center"
            />
          </motion.div>
        </AnimatePresence>
        {/* Mobile fade: image melts into page background */}
        <div className="absolute inset-x-0 bottom-0 z-10 h-16 bg-gradient-to-t from-base to-transparent sm:hidden" />
      </div>

      {/* Cinematic Overlays — desktop only */}
      <div className="absolute inset-0 z-10 hidden bg-gradient-to-r from-black via-black/60 to-transparent sm:block" />
      <div className="absolute inset-x-0 bottom-0 z-10 hidden h-[200px] bg-gradient-to-t from-black via-black/40 to-transparent sm:block" />

      {/* Content Container */}
      <div className="relative z-20 w-full">
        <div className="container-shell py-4 sm:py-0">
          <div className="max-w-[640px]">
            <AnimatePresence mode="wait">
              <motion.div
                key={`content-${page}`}
                variants={contentVariants}
                initial="hidden"
                animate="visible"
                exit="exit"
                className="flex flex-col items-start"
              >
                {/* Tag / Badge */}
                {activeSlide.tag && (
                  <motion.span 
                    variants={itemVariants}
                    className="mb-4 inline-block rounded-md bg-[#E91E8C] px-2.5 py-1 text-[11px] font-bold uppercase tracking-[1.5px] text-white shadow-lg"
                  >
                    {activeSlide.tag}
                  </motion.span>
                )}
                
                {/* Title */}
                <motion.h1 
                  variants={itemVariants}
                  className="mb-2.5 text-[20px] font-bold leading-[1.3] tracking-tight sm:text-[28px] sm:leading-[1.25] sm:text-white sm:drop-shadow-xl lg:text-[34px]"
                >
                  {activeSlide.title}
                </motion.h1>

                {/* Description */}
                {activeSlide.sub && (
                  <motion.p 
                    variants={itemVariants}
                    className="mb-6 max-w-[520px] text-[13.5px] font-medium leading-[1.6] text-ink/65 sm:mb-8 sm:text-[14.5px] sm:text-gray-300 sm:drop-shadow-lg"
                  >
                    {activeSlide.sub}
                  </motion.p>
                )}

                {/* Buttons */}
                <motion.div 
                  variants={itemVariants}
                  className="flex flex-wrap gap-3"
                >
                  <button className={`flex items-center gap-2 rounded-full border border-ink/15 bg-ink px-6 py-3 text-[13px] font-bold text-base shadow-xl transition-all hover:scale-105 active:scale-95 sm:border-0 sm:bg-white sm:text-[14px] sm:text-black ${activeSlide.ctaClass}`}>
                    <i className={`ti ${activeSlide.ctaIcon}`} />
                    <span>{activeSlide.ctaText}</span>
                  </button>
                </motion.div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>

      {/* Progress Slide dots — below content on mobile, overlaid on desktop */}
      <div className="relative z-30 flex justify-center gap-2 pb-4 sm:absolute sm:bottom-6 sm:left-1/2 sm:-translate-x-1/2 sm:pb-0">
        {bannerSlides.map((_, idx) => (
          <button
            key={idx}
            onClick={() => {
              const newDirection = idx > slideIndex ? 1 : -1;
              setPage([page + (idx - slideIndex), newDirection]);
            }}
            aria-label={`Slide ${idx + 1}`}
            className="group relative h-1.5 w-8 overflow-hidden rounded-full bg-ink/20 transition-all hover:bg-ink/40 sm:w-10 sm:bg-white/30 sm:hover:bg-white/50"
          >
            {idx === slideIndex && (
              <motion.div
                initial={{ x: "-100%" }}
                animate={{ x: 0 }}
                transition={{ duration: SLIDE_DURATION / 1000, ease: "linear" }}
                className="absolute inset-0 bg-[#E91E8C]" 
              />
            )}
          </button>
        ))}
      </div>
    </section>
  );
}