import { NextResponse } from "next/server";
import { QURAN_API_ENDPOINT } from "@/constants/surahs";

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const query = searchParams.get("q");

    if (!query || query.length < 2) {
      return NextResponse.json({ data: [] });
    }

    const response = await fetch(
      `${QURAN_API_ENDPOINT}/search/${encodeURIComponent(query)}/all`
    );
    if (!response.ok) throw new Error("Search failed");
    const data = await response.json();
    return NextResponse.json(data);
  } catch {
    return NextResponse.json({ data: [] }, { status: 500 });
  }
}
