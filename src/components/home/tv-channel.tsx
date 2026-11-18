"use client";

import { useCallback, useEffect, useState } from "react";
import type { LivestreamCard, TvFilter, TvFilterKey } from "@/types/content";
import { motion, AnimatePresence } from "framer-motion";

async function fetchFilters(): Promise<TvFilter[]> {
  const res = await fetch("/api/livestreams/filters");
  const json = await res.json();
  return json.data as TvFilter[];
}

async function fetchCards(category: TvFilterKey): Promise<LivestreamCard[]> {
  const url =
    category === "all"
      ? "/api/livestreams"
      : `/api/livestreams?category=${category}`;
  const res = await fetch(url);
  const json = await res.json();
  return json.data as LivestreamCard[];
}

export function TvChannel() {
  const [filters, setFilters] = useState<TvFilter[]>([]);
  const [cards, setCards] = useState<LivestreamCard[]>([]);
  const [activeKey, setActiveKey] = useState<TvFilterKey>("all");
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [loadingFilters, setLoadingFilters] = useState(true);
  const [loadingCards, setLoadingCards] = useState(true);

  useEffect(() => {
    fetchFilters()
      .then(setFilters)
      .finally(() => setLoadingFilters(false));
  }, []);

  const loadCards = useCallback((key: TvFilterKey) => {
    setLoadingCards(true);
    fetchCards(key)
      .then(setCards)
      .finally(() => setLoadingCards(false));
  }, []);

  useEffect(() => {
    loadCards(activeKey);
  }, [activeKey, loadCards]);

  return (
    <section className="py-3 sm:py-4">
      <div className="container-shell">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        className="overflow-hidden rounded-2xl border border-ink/10 bg-ink/[0.03] p-5 backdrop-blur-sm sm:rounded-3xl sm:p-8 lg:p-10"
      >
        {/* Section Title */}
        <div className="mb-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <div className="mb-1 text-[11px] font-black uppercase tracking-[2px] text-[#E91E8C]">
              Live & On-Demand
            </div>
            <div className="text-[19px] font-extrabold tracking-tight sm:text-[21px]">
              HEY Play Programs
            </div>
          </div>
        </div>

        {/* Mobile: dropdown filter */}
        <div className="relative mb-6 sm:hidden">
          {loadingFilters ? (
            <div className="h-[44px] w-full animate-pulse rounded-xl bg-ink/10" />
          ) : (
            <>
              <button
                onClick={() => setDropdownOpen((v) => !v)}
                aria-expanded={dropdownOpen}
                aria-haspopup="listbox"
                className={`flex w-full items-center justify-between gap-3 rounded-xl border px-4 py-2.5 text-left text-[13.5px] font-semibold transition-all ${
                  dropdownOpen
                    ? "border-[#E91E8C]/60 bg-ink/5 shadow-lg shadow-[#E91E8C]/10"
                    : "border-ink/10 bg-ink/5"
                }`}
              >
                <span className="flex min-w-0 items-center gap-2.5">
                  <span className="h-2 w-2 shrink-0 rounded-full bg-[#E91E8C] shadow-[0_0_8px_rgba(233,30,140,0.8)]" />
                  <span className="truncate">
                    {filters.find((f) => f.key === activeKey)?.label ?? "All Programs"}
                  </span>
                </span>
                <i className={`ti ti-chevron-down shrink-0 text-base text-ink/50 transition-transform duration-300 ${dropdownOpen ? "rotate-180 text-[#E91E8C]" : ""}`} />
              </button>

              <AnimatePresence>
                {dropdownOpen && (
                  <>
                    <button
                      aria-hidden
                      tabIndex={-1}
                      className="fixed inset-0 z-20 cursor-default"
                      onClick={() => setDropdownOpen(false)}
                    />
                    <motion.ul
                      initial={{ opacity: 0, y: -8, scale: 0.98 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: -8, scale: 0.98 }}
                      transition={{ duration: 0.18, ease: "easeOut" }}
                      role="listbox"
                      className="absolute inset-x-0 top-full z-30 mt-2 overflow-hidden rounded-xl border border-ink/10 bg-panel p-1.5 shadow-2xl"
                    >
                      {filters.map((filter) => {
                        const isActive = filter.key === activeKey;
                        return (
                          <li key={filter.key}>
                            <button
                              role="option"
                              aria-selected={isActive}
                              onClick={() => {
                                setActiveKey(filter.key);
                                setDropdownOpen(false);
                              }}
                              className={`flex w-full items-center justify-between gap-3 rounded-lg px-3.5 py-2.5 text-left text-[13.5px] font-semibold transition-colors ${
                                isActive
                                  ? "bg-[#E91E8C]/10 text-[#E91E8C]"
                                  : "text-ink/70 hover:bg-ink/5 hover:text-ink"
                              }`}
                            >
                              <span className="truncate">{filter.label}</span>
                              {isActive && <i className="ti ti-check shrink-0 text-base" />}
                            </button>
                          </li>
                        );
                      })}
                    </motion.ul>
                  </>
                )}
              </AnimatePresence>
            </>
          )}
        </div>

        {/* Desktop: filter pills */}
        <div className="hide-scrollbar mb-6 hidden gap-2 overflow-x-auto pb-2 sm:flex">
          {loadingFilters
            ? Array.from({ length: 5 }).map((_, i) => (
                <div
                  key={i}
                  className="h-[32px] w-20 shrink-0 animate-pulse rounded-full bg-ink/10"
                />
              ))
            : filters.map((filter) => (
                <motion.button
                  key={filter.key}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => {
                    if (filter.key === activeKey) return;
                    setActiveKey(filter.key);
                  }}
                  className={`shrink-0 cursor-pointer whitespace-nowrap rounded-full border px-4 py-1.5 text-[12.5px] font-semibold transition-all ${
                    activeKey === filter.key
                      ? "border-[#E91E8C] bg-[#E91E8C] text-white shadow-lg shadow-[#E91E8C]/20"
                      : "border-ink/10 bg-ink/5 text-ink/70 hover:border-[#E91E8C]/50 hover:text-ink"
                  }`}
                >
                  {filter.label}
                </motion.button>
              ))}
        </div>

        {/* Cards Grid */}
        <AnimatePresence mode="wait">
          {loadingCards ? (
            <CardSkeleton />
          ) : cards.length > 0 ? (
            <motion.div
              key={activeKey}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-3"
            >
              {cards.map((card, i) => (
                <motion.div
                  key={`${card.category}-${card.title}`}
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.06, duration: 0.4 }}
                >
                  <LivestreamCardItem card={card} />
                </motion.div>
              ))}
            </motion.div>
          ) : (
            <EmptyState />
          )}
        </AnimatePresence>
      </motion.div>
      </div>
    </section>
  );
}

function LivestreamCardItem({ card }: { card: LivestreamCard }) {
  return (
    <motion.a
      href={card.href || "#"}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={card.title}
      whileHover={{ y: -4, scale: 1.015 }}
      transition={{ type: "spring", stiffness: 300, damping: 20 }}
      className="block cursor-pointer overflow-hidden rounded-2xl border border-ink/10 bg-panel transition-all hover:border-[#E91E8C]/50 hover:shadow-xl hover:shadow-[#E91E8C]/10"
    >
      <div
        className="relative flex aspect-video w-full items-center justify-center overflow-hidden"
        style={{ backgroundImage: `linear-gradient(135deg, ${card.from}, ${card.to})` }}
      >
        <span
          className={`absolute left-3 top-3 rounded-full px-2.5 py-1 text-[10px] font-extrabold tracking-wider text-white shadow ${card.tagBg}`}
        >
          {card.tag}
        </span>
        <span className="flex h-12 w-12 items-center justify-center rounded-full bg-black/35 pl-0.5 backdrop-blur-sm transition-transform group-hover:scale-110">
          <i className={`ti ${card.icon} text-[22px] text-white/90`} />
        </span>
      </div>
      <div className="p-3.5">
        <div className="text-[13.5px] font-bold text-ink">{card.title}</div>
        <div className="mt-0.5 text-[12.5px] text-ink/55">{card.sub}</div>
      </div>
    </motion.a>
  );
}

function CardSkeleton() {
  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {Array.from({ length: 3 }).map((_, i) => (
        <div key={i} className="overflow-hidden rounded-2xl border border-ink/10 bg-panel">
          <div className="aspect-video w-full animate-pulse bg-ink/[0.06]" />
          <div className="space-y-2 p-4">
            <div className="h-3.5 w-3/4 animate-pulse rounded-full bg-ink/10" />
            <div className="h-3 w-1/2 animate-pulse rounded-full bg-ink/5" />
          </div>
        </div>
      ))}
    </div>
  );
}

function EmptyState() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="flex h-[140px] items-center justify-center rounded-2xl border border-ink/10 bg-ink/[0.02] text-[14px] text-ink/40"
    >
      <i className="ti ti-calendar-off mr-2 text-lg" />
      ယခုချိန်တွင် ဤ category တွင် တိုက်ရိုက်ထုတ်လွှင့်မှု မရှိသေး
    </motion.div>
  );
}