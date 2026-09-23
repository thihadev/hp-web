import { createMetadata } from "@/lib/seo";

export const metadata = createMetadata({
  title: "About Us - HEY Play Myanmar",
  description:
    "မြန်မာနိုင်ငံ၏ အကြီးမားဆုံးသော ရုပ်ရှင်၊ ဇာတ်လမ်းတွဲများနှင့် အားကစား တိုက်ရိုက်ထုတ်လွှင့်မှုများကို တစ်နေရာတည်းတွင် ကြည့်ရှုနိုင်သည့် အဆင့်မြင့် ဖျော်ဖြေရေးပလတ်ဖောင်း",
  path: "/about",
});

export default function AboutPage() {
  return (
    <main>
      <header className="page-hero">
        <span className="mb-2.5 block text-[10px] font-bold uppercase tracking-widest text-[#E91E8C]">
          ABOUT HEY PLAY
        </span>
        <h1>
          ဖျော်ဖြေမှုရသစုံပေး အချိန်နေရာမရွေး သင်နဲ့အတူရှိနေမယ့် HEY Play
        </h1>
        <p>
          မြန်မာ့ထိပ်တန်း ဇာတ်လမ်းတွဲများ၊ ရုပ်ရှင်ကားကြီးများနှင့် စိတ်လှုပ်ရှားဖွယ်ရာ LIVE အစီအစဉ်ပေါင်းစုံကို နေရာမရွေး၊ အချိန်မရွေး စုံလင်စွာ ခံစားစီးမျောလိုက်ပါ။
        </p>
      </header>

      <section className="container-shell py-8 sm:py-10">
        <div className="grid grid-cols-1 items-center gap-8 md:grid-cols-2 lg:gap-12">
          <div>
            <h3 className="mb-3 text-[16px] font-bold sm:text-[18px]">
              HEY Play ရဲ့ ရည်မှန်းချက်
            </h3>
            <p className="mb-6 text-[14px] leading-relaxed text-ink/65 sm:text-[14.5px]">
              ပရိသတ်များအတွက် အရည်အသွေးမြင့် ဖျော်ဖြေရေး Content များကို နည်းပညာဆန်းသစ်မှုများနှင့် ပေါင်းစပ်ကာ အလွယ်ကူဆုံးနှင့် အဆင်ပြေဆုံးသော Entertainment Experience တစ်ခုကို ပေးစွမ်းနိုင်ရန်နှင့်

မြန်မာနိုင်ငံမှာ အားပေးမှုအများဆုံးနှင့် ယုံကြည်စိတ်ချရဆုံးသော Entertainment Ecosystem တစ်ခုအဖြစ် ရေရှည်ရပ်တည်သွားရန် HEY Play မှ ရည်ရွယ်ထားပါသည်။
            </p>
          </div>

          <div className="relative rounded-2xl border border-ink/10 bg-panel p-5 sm:p-7">
            <span className="absolute right-4 top-[-14px] rounded-full bg-[#E91E8C] px-3.5 py-1 text-[10px] font-extrabold text-white shadow-lg shadow-[#E91E8C]/30">
              EST. 2023
            </span>
            <h4 className="mb-4 text-[14px] font-bold">HEY Play platform inside figures</h4>
            <div className="grid grid-cols-2 gap-3">
              {[
                { n: "300K+ Monthly", l: "Application Users" },
                { n: "50+ Series", l: "Own Series Creation" },
                { n: "7.5 Million+", l: "Our Audience" },
                { n: "4K/HD", l: "HD Quality Streaming & Broadcasting" },
              ].map((s) => (
                <div key={s.l} className="rounded-xl border border-ink/10 bg-ink/5 p-3.5">
                  <div className="mb-1 text-[17px] font-extrabold text-[#E91E8C] sm:text-[19px]">{s.n}</div>
                  <div className="text-[10px] uppercase tracking-wide text-ink/60">{s.l}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="container-shell py-8 sm:py-10">
        <h3 className="mb-6 text-center text-[17px] font-bold sm:mb-8 sm:text-[19px]">
          HEY Play ၏ မီဒီယာကွန်ရက်
        </h3>
        <div className="grid grid-cols-1 gap-4 sm:gap-5 md:grid-cols-3">
          {[
            {
              icon: "ti-star",
              title: "Free-to-Air TV Channel",
              desc: "တစ်နိုင်ငံလုံးရှိ အိမ်ထောင်စုများထံသို့ တိုက်ရိုက်လွှင့်ထုတ်ပေးနေသော TV Channel ဖြစ်ပြီး၊ မိသားစုလိုက် အတူတကွ ကြည့်ရှုနိုင်သည့် အစီအစဉ်များနှင့် အထူးဖျော်ဖြေရေးအစီအစဉ်များကို ထုတ်လွှင့်ပေးလျက်ရှိပါသည်။",
            },
            {
              icon: "ti-heart",
              title: "Mobile Applications",
              desc: "iOS, Android နှင့် Website တို့မှတစ်ဆင့် မိမိနှစ်သက်ရာ ရုံတင်ဇာတ်ကားကြီးများနှင့် Exclusive Series များကို Premium နှင့် Free စနစ်များဖြင့် စိတ်ကြိုက်ရွေးချယ်ကြည့်ရှုနိုင်ပါသည်။",
            },
            {
              icon: "ti-users",
              title: "Interactive Programs",
              desc: "TV နှင့် Digital နှစ်ခုလုံးတွင် ပရိသတ်များကြိုက်နှစ်သက်ပြီး ဆန်းသစ်တဲ့ Program များကို ဖန်တီးထုတ်လွှင့် တင်ဆက်ပေးသွားဖို့ ကြိုးပမ်းလျက်ရှိပါသည်။",
            },
          ].map((v) => (
            <div
              key={v.title}
              className="rounded-2xl border border-ink/10 bg-ink/[0.03] p-6 transition-all hover:-translate-y-1 hover:border-[#E91E8C]/40"
            >
              <div className="mb-3.5 flex h-10 w-10 items-center justify-center rounded-xl bg-[#E91E8C]/10 text-lg text-[#E91E8C]">
                <i className={`ti ${v.icon}`} />
              </div>
              <h4 className="mb-1.5 text-[14px] font-bold">{v.title}</h4>
              <p className="text-[13.5px] leading-relaxed text-ink/65">{v.desc}</p>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}
