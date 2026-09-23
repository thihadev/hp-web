import { NextResponse } from "next/server";
import { getMovies } from "@/lib/repositories/site-repository";

export async function GET() {
  return NextResponse.json(getMovies());
}
