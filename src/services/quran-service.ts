import { Surah, SurahData, SearchResult } from "@/types/quran";
import { ApiResponse } from "@/types/quran";

class QuranService {
  private baseUrl = "/api/quran";

  async getSurahs(): Promise<Surah[]> {
    try {
      const response = await fetch(`${this.baseUrl}/surahs`);
      if (!response.ok) throw new Error("Failed to fetch surahs");
      const data: ApiResponse<{ surahs: Surah[] }> = await response.json();
      return data.data.surahs;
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
      return data.data?.matches || [];
    } catch (error) {
      console.error("Error searching:", error);
      return [];
    }
  }
}

export const quranService = new QuranService();
