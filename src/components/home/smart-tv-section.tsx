"use client";

import { tvDevices } from "@/content/home";
import Link from "next/link";
import { motion } from "framer-motion";

export function SmartTvSection() {
  return (
    <section className="py-3 sm:py-4">
      <div className="container-shell">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
        className="overflow-hidden rounded-2xl border border-white/5 bg-gradient-to-br from-[#0a0a20] to-[#101138] p-6 text-center sm:rounded-3xl sm:p-10 lg:p-12"
      >
        <div className="mx-auto max-w-[560px]">
          <div className="mb-3 flex items-center justify-center gap-2 text-[11px] font-black uppercase tracking-[2px] text-[#E91E8C]">
            <i className="ti ti-device-tv text-[#E91E8C]" /> Complete Home Entertainment
          </div>
          <h2 className="mb-3 text-[21px] font-extrabold leading-snug sm:text-[26px] lg:text-[30px]">
            <span className="text-white">Enjoy HEY Play on</span>{" "}
            <span className="text-[#E91E8C]">your TV screen</span>
          </h2>
          <p className="mx-auto mb-8 max-w-[480px] text-[14px] leading-relaxed text-white/70 sm:text-[14.5px]">
            မိုဘိုင်းဖုန်းပေါ်တွင်သာမက Smart TV များနှင့် Android TV screens
            များပေါ်တွင်လည်း တိုက်ရိုက်ချိတ်ဆက်ကြည့်ရှုလိုက်ပါ။
          </p>
        </div>

        {/* Device Tiles — responsive grid */}
        <div className="grid grid-cols-2 justify-center gap-3 sm:flex sm:flex-wrap sm:gap-4">
          {tvDevices.map((d, i) => (
            <motion.div
              key={d.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08, duration: 0.5 }}
              whileHover={{ scale: 1.05, y: -3 }}
            >
              <Link
                href={d.link}
                target="_blank"
                className="flex flex-col items-center gap-2 rounded-2xl border border-white/10 bg-white/5 px-4 py-4 backdrop-blur-sm transition-all hover:border-[#E91E8C]/60 hover:bg-white/10 hover:shadow-lg hover:shadow-[#E91E8C]/10 sm:px-8 sm:py-5"
              >
                <i
                  className={`ti ${d.icon} text-[26px] sm:text-[30px]`}
                  style={{ color: d.color }}
                />
                <span className="text-[12.5px] font-bold text-white/85 sm:text-[13px]">{d.label}</span>
              </Link>
            </motion.div>
          ))}
        </div>
      </motion.div>
      </div>
    </section>
  );
}
