"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import { useSurahs } from "@/hooks/use-quran";
import { Input } from "@/components/ui/input";
import { motion } from "framer-motion";
import { Surah } from "@/types/quran";
import { Search } from "lucide-react";

export function SurahList() {
  const { data: surahs, isLoading, error } = useSurahs();
  const [searchQuery, setSearchQuery] = useState("");

  const filteredSurahs = useMemo(() => {
    if (!surahs) return [];
    return surahs.filter(
      (surah) =>
        surah.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        surah.englishName.toLowerCase().includes(searchQuery.toLowerCase()) ||
        surah.englishNameTranslation
          .toLowerCase()
          .includes(searchQuery.toLowerCase())
    );
  }, [surahs, searchQuery]);

  if (isLoading) return <div className="text-center py-12">Loading surahs...</div>;
  if (error) return <div className="text-center py-12 text-red-500">Failed to load surahs</div>;
  if (!surahs) return null;

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-2 bg-secondary-100 dark:bg-secondary-800 rounded-lg px-4 py-2">
        <Search className="w-5 h-5 text-secondary-500" />
        <Input
          type="text"
          placeholder="Filter by name or translation..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="bg-transparent border-0 focus-visible:ring-0"
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {filteredSurahs.map((surah, index) => (
          <SurahCard key={surah.number} surah={surah} index={index} />
        ))}
      </div>

      {filteredSurahs.length === 0 && (
        <div className="text-center py-12">
          <p className="text-secondary-600 dark:text-secondary-400">
            No surahs found matching &quot;{searchQuery}&quot;
          </p>
        </div>
      )}
    </div>
  );
}

function SurahCard({ surah, index }: { surah: Surah; index: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.05 }}
      whileHover={{ y: -2 }}
    >
      <Link
        href={`/surah/${surah.number}`}
        className="block p-5 bg-white dark:bg-secondary-900 border border-secondary-200 dark:border-secondary-700 rounded-lg hover:shadow-md hover:border-primary-300 dark:hover:border-primary-700 transition-all group"
      >
        <div className="flex items-start justify-between gap-4">
          <div className="flex-1 min-w-0">
            <div className="flex items-baseline gap-3 mb-2">
              <span className="text-2xl font-bold text-primary-600 dark:text-primary-400 flex-shrink-0">
                {surah.number}
              </span>
              <div>
                <h3 className="font-semibold text-secondary-900 dark:text-white text-lg group-hover:text-primary-600 dark:group-hover:text-primary-400 transition-colors">
                  {surah.englishName}
                </h3>
                <p className="text-sm text-secondary-600 dark:text-secondary-400">
                  {surah.name}
                </p>
              </div>
            </div>
            <p className="text-xs text-secondary-500 dark:text-secondary-500">
              {surah.englishNameTranslation}
            </p>
          </div>

          <div className="text-right flex-shrink-0">
            <p className="text-sm font-medium text-secondary-600 dark:text-secondary-400">
              {surah.numberOfAyahs} verses
            </p>
            <p className="text-xs text-secondary-500">
              {surah.revelationType}
            </p>
          </div>
        </div>
      </Link>
    </motion.div>
  );
}
