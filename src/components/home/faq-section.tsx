"use client";

import { useState } from "react";
import type { FAQItem } from "@/types/content";
import { contactItems } from "@/content/home";

type FaqSectionProps = {
  faqItems: FAQItem[];
};

export function FaqSection({ faqItems }: FaqSectionProps) {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  return (
    <section id="faq-section" className="container-shell mt-6 scroll-mt-24 sm:mt-8">
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-[minmax(0,1.35fr)_minmax(0,1fr)] lg:gap-10">
        {/* FAQ accordion */}
        <div className="order-1">
          <div className="divide-y divide-ink/10 rounded-2xl border border-ink/10 bg-panel/40">
            {faqItems.map((item, idx) => {
              const isOpen = openFaq === idx;
              return (
                <button
                  key={item.question}
                  onClick={() => setOpenFaq(isOpen ? null : idx)}
                  className="w-full px-4 py-4 text-left transition hover:bg-ink/[0.02] sm:px-5"
                  aria-expanded={isOpen}
                >
                  <div className="flex items-center justify-between gap-3 text-[14px] font-semibold sm:text-[14.5px]">
                    <span>{item.question}</span>
                    <i
                      className={`ti shrink-0 text-[16px] text-[#E91E8C] transition-transform ${
                        isOpen ? "ti-minus rotate-180" : "ti-plus"
                      }`}
                    />
                  </div>
                  {isOpen && (
                    <div className="mt-2 text-[13.5px] leading-[1.7] text-ink/60 sm:text-[14px]">{item.answer}</div>
                  )}
                </button>
              );
            })}
          </div>
        </div>

        {/* Support sidebar */}
        <aside className="order-2 lg:sticky lg:top-24 lg:self-start">
          <div className="overflow-hidden rounded-2xl border border-ink/10 bg-panel p-5 sm:p-6 dark:border-[#E91E8C]/20 dark:bg-gradient-to-br dark:from-[#0D2B8E]/40 dark:to-[#101128]">
            <h5 className="mb-2 flex items-center gap-1.5 text-[13px] font-bold uppercase tracking-[2px] text-[#E91E8C] dark:text-[#00F2FE]">
              <i className="ti ti-headset" /> 24/7 Support
            </h5>

            <div className="space-y-3">
              {contactItems.map((c) => {
                const inner = (
                  <>
                    <span className={`flex h-9 w-9 items-center justify-center rounded-lg ${c.accentBg} ${c.accentText}`}>
                      <i className={`ti ${c.icon}`} />
                    </span>
                    <span className="flex flex-col">
                      <span className="text-[11px] uppercase tracking-wider text-ink/45">{c.label}</span>
                      <span className="text-[13px] font-semibold">{c.value}</span>
                    </span>
                  </>
                );

                return c.href ? (
                  <a
                    key={c.label}
                    href={c.href}
                    className="flex items-center gap-3 rounded-xl border border-ink/10 bg-ink/5 p-3 transition hover:border-[#E91E8C]/40"
                  >
                    {inner}
                  </a>
                ) : (
                  <div key={c.label} className="flex items-center gap-3 rounded-xl border border-ink/10 bg-ink/5 p-3">
                    {inner}
                  </div>
                );
              })}
            </div>
          </div>
        </aside>
      </div>
    </section>
  );
}
