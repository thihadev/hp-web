import { weeklyChartItems } from "@/content/home";
import type { ChartItem } from "@/types/content";
import { Section } from "./ui/section";

export function WeeklyChart() {
  return (
    <Section
      tag="Weekly Chart"
      icon="ti-trending-up"
      title="လူကြိုက်အများဆုံး အစီအစဉ်များ"
      sub="ဒီအပတ် ပရိသတ်ကြည့်ရှုမှု အများဆုံး အစီအစဉ် ထိပ်တန်း ၆ ခု"
    >
      <div className="grid grid-cols-1 gap-3 pt-3 sm:grid-cols-2 lg:grid-cols-3">
        {weeklyChartItems.map((item) => (
          <ChartRow key={item.rank} item={item} />
        ))}
      </div>
    </Section>
  );
}

function ChartRow({ item }: { item: ChartItem }) {
  return (
    <div className="flex cursor-pointer items-center gap-3 rounded-xl border border-ink/10 bg-panel p-3 transition-all hover:-translate-y-0.5 hover:border-[#E91E8C]">
      <div className="w-7 text-center text-xl font-black text-[#E91E8C]/35">{item.rank}</div>
      <div
        className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg text-[18px]"
        style={{ backgroundColor: `${item.color}1a`, color: item.color }}
      >
        <i className={`ti ${item.icon}`} />
      </div>
      <div className="min-w-0">
        <div className="truncate text-[13px] font-semibold">{item.title}</div>
        <div className="mt-0.5 truncate text-[11.5px] text-ink/60">{item.subtitle}</div>
      </div>
    </div>
  );
}
