"use client";

import { useEffect } from "react";
import { useSurah, useSurahs } from "@/hooks/use-quran";
import { useReaderStore } from "@/store/reader-store";
import { ReaderHeader } from "./reader-header";
import { AyahBlock } from "./ayah-block";
import { ReaderNavigation } from "./reader-navigation";
import { motion } from "framer-motion";

interface ReaderPageProps {
  surahId: string;
}

export function ReaderPage({ surahId }: ReaderPageProps) {
  const { data: surah, isLoading, error } = useSurah(surahId);
  const { data: allSurahs } = useSurahs();
  const { setCurrentSurah, updateLastRead } = useReaderStore();

  useEffect(() => {
    if (surah) {
      setCurrentSurah(surah.number);
      
      // Handle scrolling to hash if present in URL
      const hash = window.location.hash;
      if (hash) {
        // Wait for next tick to ensure DOM is rendered
        setTimeout(() => {
          const element = document.querySelector(hash);
          if (element) {
            element.scrollIntoView({ behavior: "smooth", block: "center" });
          }
        }, 100);
      }
    }
  }, [surah, setCurrentSurah]);

  if (isLoading) {
    return (
      <div className="container max-w-4xl mx-auto px-4 py-16">
        <div className="space-y-8">
          {Array.from({ length: 5 }).map((_, i) => (
            <div
              key={i}
              className="h-24 bg-secondary-200 dark:bg-secondary-800 rounded-lg animate-pulse"
            />
          ))}
        </div>
      </div>
    );
  }

  if (error || !surah) {
    return (
      <div className="container max-w-4xl mx-auto px-4 py-16">
        <div className="text-center">
          <p className="text-red-500">Failed to load surah</p>
        </div>
      </div>
    );
  }

  const surahNumber = parseInt(surahId);
  const previousSurah = allSurahs?.find((s) => s.number === surahNumber - 1);
  const nextSurah = allSurahs?.find((s) => s.number === surahNumber + 1);

  return (
    <div className="min-h-screen">
      <ReaderHeader surah={surah} />

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5 }}
        className="container max-w-4xl mx-auto px-4 py-12"
      >
        <div className="space-y-8">
          {surah.ayahs.map((ayah, index) => (
            <motion.div
              key={ayah.number}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.02 }}
              id={`ayah-${ayah.numberInSurah}`}
              onClick={() => updateLastRead(surah.number, ayah.numberInSurah)}
            >
              <AyahBlock ayah={ayah} surahNumber={surah.number} />
            </motion.div>
          ))}
        </div>
      </motion.div>

      <ReaderNavigation
        currentSurah={surah}
        previousSurah={previousSurah}
        nextSurah={nextSurah}
      />
    </div>
  );
}
