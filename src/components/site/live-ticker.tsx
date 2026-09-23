"use client";

import { useEffect, useState } from "react";

export function LiveTicker() {
  const [tickerItems, setTickerItems] = useState<string[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchTicker() {
      try {
        const res = await fetch("/api/ticker");
        const json = await res.json();
        if (json.success && json.data) {
          setTickerItems(json.data);
        }
      } catch (error) {
        console.error("Failed to fetch ticker data:", error);
      } finally {
        setLoading(false);
      }
    }
    fetchTicker();
  }, []);

  if (loading || tickerItems.length === 0) return null;

  return (
    <div className="flex items-center gap-3 overflow-hidden whitespace-nowrap border-b border-white/10 bg-[#E91E8C] px-4 py-1.5 text-[13px] font-semibold text-white">
      <span className="animate-pulse rounded bg-white px-1.5 py-0.5 text-[9px] font-bold text-[#E91E8C]">
        LIVE UPDATES
      </span>
      <div className="inline-block animate-scroll-left pl-[100%]">
        {tickerItems.join(" • ")}
      </div>
    </div>
  );
}
