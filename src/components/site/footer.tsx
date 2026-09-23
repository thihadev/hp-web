import Link from "next/link";
import { site } from "@/content/site";

export function SiteFooter() {
  return (
    <footer className="border-t border-ink/10 bg-base pb-8 pt-12 sm:pt-14">
      <div className="container-shell">
        {/* Responsive grid: brand full-width on top, Company & Support side-by-side */}
        <div className="grid grid-cols-2 gap-8 sm:grid-cols-2 lg:grid-cols-4 lg:gap-12">
          <div className="col-span-2 space-y-5 lg:col-span-2">
            <div className="flex items-center gap-2 text-[20px] font-black tracking-[0.12em] text-ink sm:text-[21px]">
              HEY <span className="text-[#E91E8C]">Play</span>
            </div>
            <p className="max-w-[400px] text-[13.5px] leading-relaxed text-ink/60">
              {site.description}
            </p>
            <div className="text-[13px] text-ink/60 flex items-center gap-2">
              <i className="ti ti-mail text-[#E91E8C] text-base" />
              <a href={`mailto:${site.email}`} className="hover:text-ink transition-colors break-all">
                {site.email}
              </a>
            </div>
          </div>

          <div>
            <h4 className="mb-5 text-[12px] font-black uppercase tracking-[2px] text-ink/80">Company</h4>
            <div className="space-y-3.5 text-[14px] font-medium text-ink/60">
              <Link href="/about" className="block transition-all hover:translate-x-0.5 hover:text-[#E91E8C]">
                About Us
              </Link>
              <Link href="/careers" className="block transition-all hover:translate-x-0.5 hover:text-[#E91E8C]">
                Careers
              </Link>
              <Link href="/advertise" className="block transition-all hover:translate-x-0.5 hover:text-[#E91E8C]">
                Advertise with Us
              </Link>
            </div>
          </div>

          <div>
            <h4 className="mb-5 text-[12px] font-black uppercase tracking-[2px] text-ink/80">Support</h4>
            <div className="space-y-3.5 text-[14px] font-medium text-ink/60">
              <Link href="/faqs" className="block transition-all hover:translate-x-0.5 hover:text-[#E91E8C]">
                FAQ
              </Link>
              <Link href="/terms" className="block transition-all hover:translate-x-0.5 hover:text-[#E91E8C]">
                Terms & Conditions
              </Link>
              <Link href="/privacy" className="block transition-all hover:translate-x-0.5 hover:text-[#E91E8C]">
                Privacy Policy
              </Link>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-5 border-t border-ink/10 pt-7 text-center sm:flex-row sm:text-left">
          <p className="text-[12.5px] font-medium text-ink/40">© 2026 HEY Play Myanmar. All rights reserved.</p>
          <div className="flex items-center gap-4">
            <a href={site.social.facebook} target="_blank" rel="noreferrer noopener" aria-label="Facebook" className="grid h-10 w-10 place-items-center rounded-full bg-ink/5 text-ink/60 transition-all hover:scale-110 hover:bg-[#1877F2] hover:text-white">
              <i className="ti ti-brand-facebook text-xl" />
            </a>
            <a href={site.social.youtube} target="_blank" rel="noreferrer noopener" aria-label="YouTube" className="grid h-10 w-10 place-items-center rounded-full bg-ink/5 text-ink/60 transition-all hover:scale-110 hover:bg-[#FF0000] hover:text-white">
              <i className="ti ti-brand-youtube text-xl" />
            </a>
            <a href={site.social.tiktok} target="_blank" rel="noreferrer noopener" aria-label="TikTok" className="grid h-10 w-10 place-items-center rounded-full bg-ink/5 text-ink/60 transition-all hover:scale-110 hover:bg-ink hover:text-base">
              <i className="ti ti-brand-tiktok text-xl" />
            </a>
            <a href={site.social.telegram} target="_blank" rel="noreferrer noopener" aria-label="Telegram" className="grid h-10 w-10 place-items-center rounded-full bg-ink/5 text-ink/60 transition-all hover:scale-110 hover:bg-[#0088cc] hover:text-white">
              <i className="ti ti-brand-telegram text-xl" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}