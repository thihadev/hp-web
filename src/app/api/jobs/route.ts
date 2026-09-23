import { NextResponse } from "next/server";
import { getJobs } from "@/lib/repositories/site-repository";

export async function GET() {
  return NextResponse.json(getJobs());
}
