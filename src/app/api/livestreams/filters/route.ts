import { NextResponse } from "next/server";
import { tvChannelFilters } from "@/content/home";

export function GET() {
  return NextResponse.json({ success: true, data: tvChannelFilters });
}
