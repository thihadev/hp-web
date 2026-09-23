import { NextResponse } from "next/server";
import { getSeries } from "@/lib/repositories/site-repository";

export async function GET() {
  return NextResponse.json(getSeries());
}
