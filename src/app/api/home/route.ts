import { NextResponse } from "next/server";
import { getHomeContent } from "@/lib/repositories/site-repository";

export async function GET() {
  return NextResponse.json(getHomeContent());
}
