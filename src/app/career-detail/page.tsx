import { notFound } from "next/navigation";
import { createMetadata } from "@/lib/seo";
import { getJobBySlug } from "@/lib/repositories/site-repository";

const slug = "senior-ui-ux-designer";
const job = getJobBySlug(slug);

export const metadata = createMetadata({
  title: "Career Detail - Senior UI/UX Designer | HEY Play",
  description: job?.summary,
  path: `/career-detail`
});

export default function CareerDetailLandingPage() {
  if (!job) {
    notFound();
  }

  return (
    <main className="container-shell section-pad max-w-6xl">
      <p className="text-[11px] font-semibold uppercase tracking-[0.25em] text-accent-500">{job.department}</p>
      <h1 className="mt-2 text-[24px] font-black leading-tight sm:text-[30px] lg:text-[32px]">{job.title}</h1>
      <div className="mt-4 flex flex-wrap gap-2.5 text-[12.5px] text-ink/60">
        <span className="rounded-full border border-ink/10 bg-ink/5 px-3 py-1">{job.location}</span>
        <span className="rounded-full border border-ink/10 bg-ink/5 px-3 py-1">{job.type}</span>
        <span className="rounded-full border border-ink/10 bg-ink/5 px-3 py-1">{job.postedAt}</span>
      </div>
    </main>
  );
}
