import { NextResponse } from "next/server";
import { getJobBySlug } from "@/lib/repositories/site-repository";

type Params = {
  params: Promise<{ slug: string }>;
};

export async function GET(_: Request, { params }: Params) {
  const { slug } = await params;
  const job = getJobBySlug(slug);

  if (!job) {
    return NextResponse.json({ message: "Job not found" }, { status: 404 });
  }

  return NextResponse.json(job);
}
