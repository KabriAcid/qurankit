import { NextResponse } from "next/server";
import { QURAN_API_ENDPOINT } from "@/constants/surahs";

export async function GET() {
  try {
    const response = await fetch(`${QURAN_API_ENDPOINT}/surah`);
    if (!response.ok) throw new Error("Failed to fetch surahs");
    const data = await response.json();
    return NextResponse.json(data);
  } catch {
    return NextResponse.json(
      { error: "Failed to fetch Surahs" },
      { status: 500 }
    );
  }
}
