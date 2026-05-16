"use client";

import { SurahData } from "@/types/quran";

interface ReaderHeaderProps {
  surah: SurahData;
}

export function ReaderHeader({ surah }: ReaderHeaderProps) {
  return (
    <div className="sticky top-16 z-40 bg-white dark:bg-secondary-900 border-b border-secondary-200 dark:border-secondary-800 backdrop-blur-sm bg-opacity-95 dark:bg-opacity-95">
      <div className="container max-w-4xl mx-auto px-4 py-6">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div>
            <h1 className="text-3xl md:text-4xl font-bold text-secondary-900 dark:text-white">
              {surah.englishName}
            </h1>
            <div className="flex items-center gap-4 mt-2 text-secondary-600 dark:text-secondary-400">
              <p className="text-lg ayah-text">{surah.name}</p>
              <span className="text-sm">•</span>
              <p className="text-sm">Surah {surah.number}</p>
              <span className="text-sm">•</span>
              <p className="text-sm">{surah.numberOfAyahs} Ayahs</p>
              <span className="text-sm">•</span>
              <p className="text-sm">{surah.revelationType}</p>
            </div>
          </div>
        </div>
        <div className="mt-4 h-0.5 bg-gradient-to-r from-primary-600 via-primary-500 to-transparent" />
      </div>
    </div>
  );
}
