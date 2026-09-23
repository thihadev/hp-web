import Link from "next/link";
import type { MediaItem } from "@/types/content";

type Props = {
  title: string;
  subtitle: string;
  items: MediaItem[];
};

export function MediaGrid({ title, subtitle, items }: Props) {
  return (
    <section className="container-shell section-pad">
      <header className="max-w-3xl">
        <p className="text-[11px] font-semibold uppercase tracking-[0.25em] text-accent-500">{subtitle}</p>
        <h1 className="mt-2 text-[24px] font-black leading-tight sm:text-[30px] lg:text-[34px]">{title}</h1>
      </header>
      <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {items.map((item) => (
          <Link
            key={item.slug}
            href={item.href}
            className="group overflow-hidden rounded-2xl border border-ink/10 bg-ink/5 p-3 transition hover:-translate-y-1 hover:border-[#E91E8C]/50 hover:bg-ink/10 sm:p-4"
          >
            <div
              className="relative flex h-48 items-end overflow-hidden rounded-xl bg-cover bg-center p-4 text-white shadow-glow sm:h-56"
              style={{ backgroundImage: `url(${item.image})` }}
            >
              <div className="absolute inset-0 bg-gradient-to-t from-[#05050f]/90 via-[#05050f]/40 to-transparent" />
              <div className="relative z-10 w-full min-w-0">
                {item.badge ? (
                  <div className="mb-2 inline-flex rounded-full bg-black/35 px-2.5 py-1 text-[9px] font-bold uppercase tracking-[0.2em] text-white/80">
                    {item.badge}
                  </div>
                ) : null}
                <h2 className="truncate text-[17px] font-black text-white sm:text-[19px]">{item.title}</h2>
                <p className="mt-0.5 truncate text-[13px] text-white/70">{item.subtitle}</p>
              </div>
            </div>
            <div className="mt-3 flex items-center justify-between px-1 text-[13px] text-ink/65">
              <span className="truncate">{item.genre}</span>
              <span className="ml-2 shrink-0 font-semibold text-ink group-hover:text-accent-500">Open</span>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
