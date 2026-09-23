"use client";

import { appFeatures, storeButtons } from "@/content/home";
import { motion } from "framer-motion";

export function AppDownload() {
  return (
    <section className="py-3 sm:py-4">
      <div className="container-shell">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
        className="overflow-hidden rounded-2xl border border-ink/10 bg-gradient-to-br from-[#0a0a20] to-[#101138] p-5 sm:rounded-3xl sm:p-8 lg:p-12"
      >
        <div className="grid grid-cols-1 gap-8 md:grid-cols-[1.5fr_1fr] md:items-center lg:gap-12">
          {/* Left — Text Content */}
          <div>
            <div className="mb-3 flex items-center gap-2 text-[11px] font-black uppercase tracking-[2px] text-[#00F2FE]">
              <i className="ti ti-download" /> HEY PLAY APPLICATION
            </div>
            <h2 className="mb-3 text-[21px] font-extrabold leading-snug sm:text-[26px] lg:text-[30px]">
              <span className="text-white">ဘယ်နေရာရောက်ရောက်</span>{" "}
              <span className="text-[#00F2FE]">ဖျော်ဖြေမှုအပြည့်အဝ</span> <span className="text-white">ယူပါ</span>
            </h2>
            <p className="mb-6 text-[14px] leading-relaxed text-white/75 sm:text-[14.5px]">
              Mobile App ကို အသုံးပြုပြီး သင့်အကြိုက်ဆုံး ဇာတ်လမ်းများကို HD Quality ဖြင့်
              ဒေါင်းလုဒ်ရယူကာ ကြည့်ရှုလိုက်ပါ။
            </p>

            {/* Feature Pills */}
            <div className="flex flex-wrap gap-x-5 gap-y-2.5">
              {appFeatures.map((f) => (
                <span key={f.label} className="flex items-center gap-2 text-[13.5px] font-semibold text-white/85">
                  <i className={`ti ${f.icon} text-[#00F2FE] text-base`} />
                  {f.label}
                </span>
              ))}
            </div>
          </div>

          {/* Right — Store Buttons (stuck to side corner on md+) */}
          <div className="flex w-full flex-col gap-3 sm:flex-row md:max-w-[300px] md:flex-col md:justify-self-end">
            {storeButtons.map((b, i) => (
              <motion.div
                key={b.store}
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 + 0.3, duration: 0.5 }}
                className="flex flex-1 md:flex-none items-center gap-3.5 rounded-2xl border border-white/10 bg-white/5 p-3.5 backdrop-blur-md transition-all hover:scale-[1.03] hover:border-[#E91E8C]/60 hover:shadow-lg hover:shadow-[#E91E8C]/20 cursor-pointer"
              >
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-white text-[#05050f] shadow-md">
                  <i className="ti ti-qrcode text-2xl" />
                </div>
                <div>
                  <span className="block text-[9px] font-black uppercase tracking-widest text-[#00F2FE]">
                    {b.store}
                  </span>
                  <span className="block text-[13.5px] font-bold text-white">{b.os}</span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </motion.div>
      </div>
    </section>
  );
}