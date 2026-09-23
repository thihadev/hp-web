import { createMetadata } from "@/lib/seo";

export const metadata = createMetadata({
  title: "Terms & Conditions - HEY Play Myanmar",
  description: "Terms and conditions for using HEY Play's website and applications.",
  path: "/terms"
});

export default function TermsPage() {
  return (
    <main className="container-shell section-pad max-w-4xl">
      <p className="text-[11px] font-semibold uppercase tracking-[0.25em] text-accent-500">Legal Agreements</p>
      <h1 className="mt-2 text-[24px] font-black leading-tight sm:text-[30px]">စည်းကမ်းသတ်မှတ်ချက်များ</h1>
      <p className="mt-3 text-[14px] leading-7 text-ink/65">နောက်ဆုံးပြင်ဆင်သည့်ရက်စွဲ - မေလ၊ ၂၀၂၆ ခုနှစ်</p>
    </main>
  );
}
