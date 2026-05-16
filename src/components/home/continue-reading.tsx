"use client";

import { useReaderStore } from "@/store/reader-store";
import Link from "next/link";
import { motion } from "framer-motion";
import { useSurahs } from "@/hooks/use-quran";
import { ArrowRight } from "lucide-react";

export function ContinueReading() {
  const lastRead = useReaderStore((state) => state.lastRead);
  const { data: surahs } = useSurahs();

  if (!lastRead || !surahs) return null;

  const surah = surahs.find((s) => s.number === lastRead.surah);
  if (!surah) return null;

  return (
    <section className="py-12 md:py-16 bg-gradient-to-r from-primary-50 to-primary-100/50 dark:from-primary-950/30 dark:to-primary-900/20 border-y border-primary-200 dark:border-primary-800">
      <div className="container max-w-7xl mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5 }}
          className="flex items-center justify-between bg-white dark:bg-secondary-900 rounded-xl p-6 md:p-8 shadow-lg border border-primary-200 dark:border-primary-800"
        >
          <div className="flex-1">
            <p className="text-sm text-primary-600 dark:text-primary-400 font-semibold mb-2 uppercase tracking-wide">
              Continue Reading
            </p>
            <h3 className="text-2xl md:text-3xl font-bold text-secondary-900 dark:text-white mb-2">
              {surah.englishName} <span className="text-primary-600">({surah.name})</span>
            </h3>
            <p className="text-secondary-600 dark:text-secondary-400">
              Ayah {lastRead.ayah} of {surah.numberOfAyahs}
            </p>
          </div>

          <Link
            href={`/surah/${lastRead.surah}#ayah-${lastRead.ayah}`}
            className="flex items-center gap-2 px-6 py-3 bg-primary-600 text-white font-semibold rounded-lg hover:bg-primary-700 transition-colors whitespace-nowrap ml-4"
          >
            <span>Resume</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
