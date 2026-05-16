"use client";

import { useQuery } from "@tanstack/react-query";
import { quranService } from "@/services/quran-service";
import { Surah, SurahData } from "@/types/quran";

export function useSurahs() {
  return useQuery<Surah[]>({
    queryKey: ["surahs"],
    queryFn: () => quranService.getSurahs(),
    staleTime: 1000 * 60 * 60,
  });
}

export function useSurah(surahId: string | number) {
  return useQuery<SurahData>({
    queryKey: ["surah", surahId],
    queryFn: () => quranService.getSurah(surahId),
    enabled: !!surahId,
    staleTime: 1000 * 60 * 60,
  });
}

export function useSearch(query: string) {
  return useQuery({
    queryKey: ["search", query],
    queryFn: () => quranService.search(query),
    enabled: !!query && query.length > 1,
    staleTime: 1000 * 60 * 5,
  });
}
