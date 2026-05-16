import { NextResponse } from "next/server";
import { QURAN_API_ENDPOINT, QURAN_EDITIONS } from "@/constants/surahs";

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const [arabicRes, translationRes] = await Promise.all([
      fetch(`${QURAN_API_ENDPOINT}/surah/${id}/${QURAN_EDITIONS.ARABIC}`),
      fetch(`${QURAN_API_ENDPOINT}/surah/${id}/${QURAN_EDITIONS.ENGLISH_TRANSLATION}`),
    ]);

    if (!arabicRes.ok || !translationRes.ok) {
      throw new Error("Failed to fetch surah data");
    }

    const [arabicData, translationData] = await Promise.all([
      arabicRes.json(),
      translationRes.json(),
    ]);

    const combinedData = {
      ...arabicData.data,
      ayahs: arabicData.data.ayahs.map((ayah: any, index: number) => ({
        ...ayah,
        translation: translationData.data.ayahs[index]?.text,
      })),
    };

    return NextResponse.json({ data: combinedData });
  } catch {
    return NextResponse.json(
      { error: "Failed to fetch Surah" },
      { status: 500 }
    );
  }
}
