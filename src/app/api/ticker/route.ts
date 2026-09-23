import { NextResponse } from "next/server";
import { bannerTicker } from "@/content/home";

export function GET() {
  return NextResponse.json({ success: true, data: bannerTicker });
}
