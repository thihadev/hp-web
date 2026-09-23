import { NextRequest, NextResponse } from "next/server";
import { livestreamCards } from "@/content/home";
import type { TvFilterKey } from "@/types/content";

export function GET(request: NextRequest) {
  const { searchParams } = request.nextUrl;
  const category = searchParams.get("category") as TvFilterKey | null;

  const data =
    !category || category === "all"
      ? livestreamCards
      : livestreamCards.filter((c) => c.category === category);

  return NextResponse.json({ success: true, data });
}
