import { getHomeContent } from "@/lib/repositories/site-repository";
import { createMetadata } from "@/lib/seo";
import { FaqSection } from "@/components/home/faq-section";

export const metadata = createMetadata({
  title: "FAQs | HEY Play Myanmar",
  description: "Frequently asked questions and support for HEY Play.",
  path: "/faqs"
});

export default function FaqsPage() {
  const { faqItems } = getHomeContent();
  return (
    <main className="min-h-[70vh] overflow-x-hidden bg-base pb-12 pt-8 sm:pt-10">
      {/* FAQ Page Header */}
      <div className="container-shell">
        <h2 className="mb-2 flex items-center gap-1.5 text-[13px] font-bold uppercase tracking-[2px] text-[#E91E8C] dark:text-[#00F2FE]">
          <i className="ti ti-help" /> Support Center
        </h2>
        <p className="max-w-2xl text-[14px] leading-relaxed text-ink/65 sm:text-[14.5px]">
          HEY Play ၏ ဝန်ဆောင်မှုများနှင့် ပတ်သက်၍ သင်သိလိုသမျှကို ဤနေရာတွင် ရှာဖွေနိုင်ပါသည်။ အခြားလိုအပ်ချက်များရှိပါကလည်း ကျွန်ုပ်တို့၏ Customer Support သို့ ဆက်သွယ်မေးမြန်းနိုင်ပါသည်။
        </p>
      </div>

      <FaqSection faqItems={faqItems} />

      {/* Location / Map Section */}
      <section className="container-shell mt-8 sm:mt-10">
        <div className="overflow-hidden rounded-2xl border border-ink/10 bg-panel sm:rounded-3xl dark:border-white/10 dark:bg-gradient-to-br dark:from-[#101128] dark:to-[#0a0a1a]">
          <div className="grid grid-cols-1 lg:grid-cols-2">
            <div className="flex flex-col justify-center p-5 sm:p-8 lg:p-10">
              <h2 className="mb-2 flex items-center gap-1.5 text-[13px] font-bold uppercase tracking-[2px] text-[#E91E8C]">
                <i className="ti ti-map-pin" /> Our Location
              </h2>
              {/* <h4 className="mb-6 text-[26px] font-bold tracking-tight sm:text-[32px]">
                ရုံးချုပ် တည်နေရာ
              </h4> */}
              <p className="mb-8 text-[14px] leading-relaxed text-ink/65 sm:text-[14.5px]">
                ကျွန်ုပ်တို့၏ ရုံးချုပ်သို့ လူကိုယ်တိုင်လာရောက်၍သော်လည်းကောင်း၊ ဖုန်းဖြင့်သော်လည်းကောင်း ဆက်သွယ်မေးမြန်းနိုင်ပါသည်။ လိုအပ်သော အကူအညီများကို အချိန်မရွေး ပံ့ပိုးပေးရန် အသင့်ရှိနေပါသည်။
              </p>
              
              <div className="space-y-5">
                <div className="flex gap-3.5 items-start">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-ink/5 border border-ink/10 text-[#E91E8C] transition hover:bg-[#E91E8C] hover:border-[#E91E8C] hover:text-white">
                    <i className="ti ti-building text-lg" />
                  </div>
                  <div className="min-w-0">
                    <h4 className="text-[13.5px] font-bold text-ink">Address</h4>
                    <p className="mt-1 text-[13.5px] leading-relaxed text-ink/65">No.631 A-1, Pyay Road & Inya Road Junction, 2 Ward, Kamayut Township, Yangon, Myanmar.</p>
                  </div>
                </div>
                
                <div className="flex gap-3.5 items-start">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-ink/5 border border-ink/10 text-[#0090a8] transition hover:bg-[#E91E8C] hover:border-[#E91E8C] hover:text-white dark:text-[#00F2FE]">
                    <i className="ti ti-phone text-lg" />
                  </div>
                  <div>
                    <h4 className="text-[13.5px] font-bold text-ink">Phone</h4>
                    <p className="mt-1 text-[13.5px] leading-relaxed text-ink/65">+95 9 793 276 777</p>
                  </div>
                </div>

                <div className="flex gap-3.5 items-start">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-ink/5 border border-ink/10 text-[#149a00] transition hover:bg-[#E91E8C] hover:border-[#E91E8C] hover:text-white dark:text-[#39ff14]">
                    <i className="ti ti-clock text-lg" />
                  </div>
                  <div>
                    <h4 className="text-[13.5px] font-bold text-ink">Office Time</h4>
                    <p className="mt-1 text-[13.5px] leading-relaxed text-ink/65">တနင်္လာ မှ သောကြာ<br/>(မနက် ၉:၀၀ - ညနေ ၅:၀၀)</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="relative min-h-[280px] sm:min-h-[350px] lg:min-h-full">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3818.8326749101852!2d96.13057317539145!3d16.834654983961254!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x30c1ebd9e31814a7%3A0x56235db2a4250ef!2sHEY%20Play!5e0!3m2!1sen!2sjp!4v1785487674411!5m2!1sen!2sjp"
                className="absolute inset-0 h-full w-full transition-all"
                allowFullScreen={true}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              ></iframe>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
