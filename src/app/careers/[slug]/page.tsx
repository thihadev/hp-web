import { notFound } from "next/navigation";
import { getJobBySlug } from "@/lib/repositories/site-repository";
import { createMetadata } from "@/lib/seo";

type Props = {
  params: Promise<{ slug: string }>;
};

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const job = getJobBySlug(slug);

  if (!job) {
    return createMetadata({ title: "Career Detail - HEY Play", path: `/careers/${slug}` });
  }

  return createMetadata({
    title: `${job.title} | HEY Play`,
    description: job.summary,
    path: `/careers/${slug}`
  });
}

export default async function CareerDetailPage({ params }: Props) {
  const { slug } = await params;
  const job = getJobBySlug(slug);

  if (!job) {
    notFound();
  }

  return (
    <main className="container-shell section-pad max-w-6xl">
      <p className="text-[11px] font-semibold uppercase tracking-[0.25em] text-accent-500">{job.department}</p>
      <h1 className="mt-2 text-[24px] font-black leading-tight sm:text-[30px] lg:text-[32px]">{job.title}</h1>
      <div className="mt-4 flex flex-wrap gap-2.5 text-[12px] text-ink/60">
        <span className="rounded-full border border-ink/10 bg-ink/5 px-3 py-1">{job.location}</span>
        <span className="rounded-full border border-ink/10 bg-ink/5 px-3 py-1">{job.type}</span>
        <span className="rounded-full border border-ink/10 bg-ink/5 px-3 py-1">{job.postedAt}</span>
      </div>

      <section className="mt-8 grid grid-cols-1 gap-5 lg:grid-cols-[1.4fr_0.8fr]">
        <div className="space-y-5">
          <div className="glass-panel rounded-2xl p-5 sm:p-6">
            <h2 className="text-[16px] font-bold">Job Overview</h2>
            <div className="mt-3 space-y-3 text-[13.5px] leading-6 text-ink/65">
              {job.overview.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
          </div>
          <div className="glass-panel rounded-2xl p-5 sm:p-6">
            <h2 className="text-[16px] font-bold">Responsibilities</h2>
            <ul className="mt-3 space-y-2.5 text-[13.5px] leading-6 text-ink/65">
              {job.responsibilities.map((item) => (
                <li key={item}>• {item}</li>
              ))}
            </ul>
          </div>
          <div className="glass-panel rounded-2xl p-5 sm:p-6">
            <h2 className="text-[16px] font-bold">Requirements</h2>
            <ul className="mt-3 space-y-2.5 text-[13.5px] leading-6 text-ink/65">
              {job.requirements.map((item) => (
                <li key={item}>• {item}</li>
              ))}
            </ul>
          </div>
        </div>
        <aside className="space-y-5">
          <div className="glass-panel rounded-2xl p-5 sm:p-6">
            <h2 className="text-[16px] font-bold">Benefits & Perks</h2>
            <div className="mt-3 space-y-3">
              {job.perks.map((perk) => (
                <div key={perk.title} className="rounded-xl border border-ink/10 bg-ink/5 p-3.5">
                  <div className="text-[13px] font-semibold">{perk.title}</div>
                  <p className="mt-1 text-[12.5px] text-ink/65">{perk.description}</p>
                </div>
              ))}
            </div>
          </div>
          <div className="glass-panel rounded-2xl p-5 sm:p-6">
            <h2 className="text-[16px] font-bold">Apply</h2>
            <p className="mt-2 text-[13px] text-ink/65">အွန်လိုင်းလျှောက်လွှာအတွက် API endpoint ကို နောက်ပိုင်းတွင် ချိတ်ဆက်နိုင်ရန် structure ကို ပြင်ဆင်ထားပါသည်။</p>
          </div>
        </aside>
      </section>
    </main>
  );
}
