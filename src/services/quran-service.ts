import { Surah, SurahData, SearchResult } from "@/types/quran";
import { ApiResponse } from "@/types/quran";

class QuranService {
  private baseUrl = "/api/quran";

  async getSurahs(): Promise<Surah[]> {
    try {
      const response = await fetch(`${this.baseUrl}/surahs`);
      if (!response.ok) throw new Error("Failed to fetch surahs");
      const data: ApiResponse<Surah[]> = await response.json();
      return data.data;
    } catch (error) {
      console.error("Error fetching surahs:", error);
      throw error;
    }
  }

  async getSurah(surahId: string | number): Promise<SurahData> {
    try {
      const response = await fetch(`${this.baseUrl}/surah/${surahId}`);
      if (!response.ok) throw new Error("Failed to fetch surah");
      const data: { data: SurahData } = await response.json();
      return data.data;
    } catch (error) {
      console.error("Error fetching surah:", error);
      throw error;
    }
  }

  async search(query: string): Promise<SearchResult[]> {
    try {
      if (!query || query.length < 2) return [];
      const response = await fetch(
        `${this.baseUrl}/search?q=${encodeURIComponent(query)}`
      );
      if (!response.ok) throw new Error("Search failed");
      const data: ApiResponse<any> = await response.json();
      
      if (!data.data || !data.data.matches) return [];

      return data.data.matches.map((match: any) => ({
        surahNumber: match.surah.number,
        surahName: match.surah.englishName,
        ayahNumber: match.numberInSurah,
        ayahText: match.text,
        translation: match.text,
        matchType: match.edition.type === "translation" ? "translation" : "ayah",
      }));
    } catch (error) {
      console.error("Error searching:", error);
      return [];
    }
  }
}

export const quranService = new QuranService();
