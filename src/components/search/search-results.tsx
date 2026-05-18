"use client";

import Link from "next/link";
import { SearchResult } from "@/types/quran";
import { motion } from "framer-motion";
import { highlightText } from "@/utils/highlight";

interface SearchResultsProps {
  results: SearchResult[];
  query: string;
}

export function SearchResults({ results, query }: SearchResultsProps) {
  if (results.length === 0) {
    return (
      <div className="text-center py-12">
        <p className="text-secondary-600 dark:text-secondary-400">
          No results found
        </p>
      </div>
    );
  }

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.05,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 10 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.3 },
    },
  };

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className="space-y-4"
    >
      {results.map((result, index) => (
        <motion.div key={`${result.surahNumber}-${result.ayahNumber}-${index}`} variants={itemVariants}>
          <SearchResultCard result={result} query={query} />
        </motion.div>
      ))}
    </motion.div>
  );
}

function SearchResultCard({
  result,
  query,
}: {
  result: SearchResult;
  query: string;
}) {
  return (
    <Link
      href={`/surah/${result.surahNumber}#ayah-${result.ayahNumber}`}
      className="block p-5 bg-white dark:bg-secondary-900 border border-secondary-200 dark:border-secondary-700 rounded-lg hover:shadow-md hover:border-primary-300 dark:hover:border-primary-700 transition-all group"
    >
      <div className="flex items-start justify-between gap-4 mb-3">
        <div className="flex-1 min-w-0">
          <p className="text-sm font-semibold text-primary-600 dark:text-primary-400 mb-1">
            {result.surahName} • Ayah {result.ayahNumber}
          </p>
          <p className="text-sm text-secondary-500 dark:text-secondary-400">
            {result.matchType === "surah"
              ? "Surah name match"
              : result.matchType === "translation"
                ? "Translation match"
                : "Ayah text"}
          </p>
        </div>
      </div>

      {result.matchType === "ayah" && result.ayahText && (
        <p className="text-base ayah-text text-secondary-900 dark:text-white mb-3 leading-relaxed text-right line-clamp-2">
          {result.ayahText}
        </p>
      )}

      {result.matchType === "translation" && result.translation && (
        <p 
          className="text-base text-secondary-700 dark:text-secondary-300 mb-3 line-clamp-2"
          dangerouslySetInnerHTML={{ __html: highlightText(result.translation, query) }}
        />
      )}

      <p className="text-xs text-secondary-500 group-hover:text-primary-600 dark:group-hover:text-primary-400 transition-colors">
        Read full surah
      </p>
    </Link>
  );
}
