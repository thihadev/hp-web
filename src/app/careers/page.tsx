import Link from "next/link";
import { getJobs } from "@/lib/repositories/site-repository";
import { createMetadata } from "@/lib/seo";

export const metadata = createMetadata({
  title: "Careers - HEY Play Myanmar",
  description: "Open roles at HEY Play Myanmar and a quick application form.",
  path: "/careers"
});

export default function CareersPage() {
  const jobs = getJobs();

  return (
    <main className="container-shell section-pad">
      <header className="max-w-3xl space-y-3">
        <p className="text-[11px] font-semibold uppercase tracking-[0.25em] text-accent-500">Join Our Team</p>
        <h1 className="text-[24px] font-black leading-tight sm:text-[30px] lg:text-[34px]">လုပ်ငန်းခွင်အခွင့်အလမ်းများ</h1>
        <p className="max-w-3xl text-[14px] leading-7 text-ink/65 sm:text-[14.5px]">
          ကျွန်ုပ်တို့နှင့်အတူ မြန်မာနိုင်ငံ၏ အပန်းဖြေဖျော်ဖြေမှုကဏ္ဍသစ်ကို ဆန်းသစ်တီထွင်ဖန်တီးမည့် အဖွဲ့သားသစ်များကို ကြိုဆိုလျက်ရှိပါသည်။
        </p>
      </header>

      <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-[1.2fr_0.8fr]">
        <section className="space-y-4">
          {jobs.map((job) => (
            <article key={job.slug} className="glass-panel rounded-2xl p-5 sm:p-6">
              <div className="flex flex-wrap gap-2 text-[10px] font-semibold uppercase tracking-[0.15em] text-ink/55">
                <span className="rounded-full border border-ink/10 bg-ink/5 px-2.5 py-1">{job.type}</span>
                <span className="rounded-full border border-ink/10 bg-ink/5 px-2.5 py-1">{job.location}</span>
              </div>
              <h2 className="mt-3 text-[17px] font-bold sm:text-[19px]">{job.title}</h2>
              <p className="mt-2 text-[13.5px] leading-6 text-ink/65">{job.summary}</p>
              <Link href={`/careers/${job.slug}`} className="mt-4 inline-flex text-[13px] font-semibold text-accent-500 hover:text-accent-400">
                အသေးစိတ်ကြည့်ရှုရန်
              </Link>
            </article>
          ))}
        </section>

        <aside className="glass-panel h-fit rounded-2xl p-5 sm:p-6">
          <h2 className="text-[17px] font-bold">Quick Apply</h2>
          <p className="mt-1.5 text-[13.5px] text-ink/65">ယခုပင် သင့် CV အချက်အလက်ကို ပေးပို့လိုက်ပါ</p>
          <form className="mt-5 space-y-3.5">
            <input className="w-full rounded-xl border border-ink/10 bg-ink/5 px-4 py-2.5 text-[13px] text-ink outline-none transition placeholder:text-ink/35 focus:border-[#E91E8C]/60 focus:ring-2 focus:ring-[#E91E8C]/20" placeholder="သင့်အမည်" />
            <input className="w-full rounded-xl border border-ink/10 bg-ink/5 px-4 py-2.5 text-[13px] text-ink outline-none transition placeholder:text-ink/35 focus:border-[#E91E8C]/60 focus:ring-2 focus:ring-[#E91E8C]/20" placeholder="name@example.com" />
            <input className="w-full rounded-xl border border-ink/10 bg-ink/5 px-4 py-2.5 text-[13px] text-ink outline-none transition placeholder:text-ink/35 focus:border-[#E91E8C]/60 focus:ring-2 focus:ring-[#E91E8C]/20" placeholder="လျှောက်ထားလိုသည့်ရာထူး" />
            <button type="button" className="w-full rounded-full bg-accent-500 px-5 py-2.5 text-[13px] font-semibold text-white transition hover:bg-accent-600">
              တင်သွင်းပါ
            </button>
          </form>
        </aside>
      </div>
    </main>
  );
}
