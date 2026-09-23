import { createMetadata } from "@/lib/seo";

export const metadata = createMetadata({
  title: "Privacy Policy - HEY Play Myanmar",
  description: "How HEY Play collects, uses, and protects user information.",
  path: "/privacy"
});

export default function PrivacyPage() {
  return (
    <main className="container-shell section-pad max-w-4xl">
      <p className="text-[11px] font-semibold uppercase tracking-[0.25em] text-accent-500">Data Protection</p>
      <h1 className="mt-2 text-[24px] font-black leading-tight sm:text-[30px]">ကိုယ်ရေးအချက်အလက်မူဝါဒ</h1>
      <p className="mt-3 text-[14px] leading-7 text-ink/65">သင်၏ ကိုယ်ရေးကိုယ်တာလုံခြုံမှုကို ကျွန်ုပ်တို့ အပြည့်အဝ တာဝန်ယူ ကာကွယ်ပေးပါသည်</p>
    </main>
  );
}
