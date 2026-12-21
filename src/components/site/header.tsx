"use client";

import Link from "next/link";
import { useState, useEffect } from "react";
import { LiveTicker } from "./live-ticker";
import { ThemeToggle } from "./theme-toggle";
import { motion, AnimatePresence } from "framer-motion";

const navItems = [
  { href: "/", label: "Home" },
  { href: "/livetv", label: "Live TV" },
  { href: "/about", label: "About Us" },
  // { href: "/careers", label: "Career" },
  { href: "/faqs", label: "FAQs" },
  { href: "/advertise", label: "Advertise" }
];

export function SiteHeader() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      {/* Banner / ticker scrolls away — not fixed */}
      <LiveTicker />

      {/* Fixed header — standalone, not attached to banner */}
      <header className={`sticky top-0 z-50 transition-all duration-300 ${
        isScrolled ? "shadow-lg shadow-black/40" : ""
      }`}>
      <nav
        className="border-b border-ink/10 bg-base/80 backdrop-blur-xl py-3"
      >
        <div className="container-shell flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2 text-[19px] font-black tracking-[0.12em] text-ink transition-transform hover:scale-105 sm:text-[20px]">
            HEY <span className="text-[#E91E8C]">Play</span>
          </Link>
          
          <div className="hidden items-center gap-7 lg:flex lg:ml-auto xl:gap-8">
            {navItems.map((item) => (
              <Link key={item.href} href={item.href} className="relative text-[15px] font-semibold text-ink/70 transition-colors hover:text-ink group">
                {item.label}
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-[#E91E8C] transition-all group-hover:w-full" />
              </Link>
            ))}
          </div>

          {/* <div className="hidden lg:ml-6 lg:block">
            <ThemeToggle />
          </div> */}

          {/* Mobile controls */}
          <div className="flex items-center gap-2 lg:hidden">
            {/* <ThemeToggle /> */}
            <button 
              className="grid h-10 w-10 place-items-center rounded-full border border-ink/10 bg-ink/5 text-ink/80 hover:text-ink"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-label="Toggle menu"
            >
              <i className={`ti ${mobileMenuOpen ? 'ti-x' : 'ti-menu-2'} text-xl`} />
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Navigation Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute left-0 right-0 top-full border-b border-ink/10 bg-base/95 backdrop-blur-2xl lg:hidden shadow-2xl"
          >
            <div className="flex flex-col px-4 py-5 space-y-1 sm:px-6">
              {navItems.map((item) => (
                <Link 
                  key={item.href} 
                  href={item.href} 
                  onClick={() => setMobileMenuOpen(false)}
                  className="rounded-xl px-3 py-2.5 text-[15px] font-bold text-ink/80 transition-colors hover:bg-ink/5 hover:text-[#E91E8C]"
                >
                  {item.label}
                </Link>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
      </header>
    </>
  );
}
