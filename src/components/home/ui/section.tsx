import type { ReactNode } from "react";

// ─── Section Head ──────────────────────────────────────────────────────────
type SectionHeadProps = {
  title: string;
  tag?: string;
  icon?: string;
  sub?: string;
};

export function SectionHead({ title, tag, icon, sub }: SectionHeadProps) {
  return (
    <div className="mb-1">
      {tag && (
        <div className="mb-1 flex items-center gap-1.5 text-[11px] font-black uppercase tracking-[2px] text-[#E91E8C]">
          {icon && <i className={`ti ${icon}`} />} {tag}
        </div>
      )}
      <h2 className="text-[18px] font-extrabold tracking-tight text-ink sm:text-[20px] lg:text-[22px]">
        {title}
      </h2>
      {sub && <p className="mt-1 text-[13.5px] leading-relaxed text-ink/60 sm:text-[14px]">{sub}</p>}
    </div>
  );
}

// ─── Section Wrapper ───────────────────────────────────────────────────────
type SectionProps = SectionHeadProps & {
  children: ReactNode;
};

export function Section({ title, tag, icon, sub, children }: SectionProps) {
  return (
    <section className="py-2 sm:py-3 lg:py-4">
      <div className="container-shell">
        <SectionHead title={title} tag={tag} icon={icon} sub={sub} />
        {children}
      </div>
    </section>
  );
}
