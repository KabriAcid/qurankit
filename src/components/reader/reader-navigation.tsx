"use client";

import Link from "next/link";
import { Surah } from "@/types/quran";
import { ChevronLeft, ChevronRight } from "lucide-react";

interface ReaderNavigationProps {
  currentSurah: Surah;
  previousSurah?: Surah;
  nextSurah?: Surah;
}

export function ReaderNavigation({
  currentSurah,
  previousSurah,
  nextSurah,
}: ReaderNavigationProps) {
  return (
    <div className="border-t border-secondary-200 dark:border-secondary-800 bg-secondary-50 dark:bg-secondary-900 py-8">
      <div className="container max-w-4xl mx-auto px-4">
        <div className="grid grid-cols-3 gap-4">
          {previousSurah ? (
            <Link
              href={`/surah/${previousSurah.number}`}
              className="group p-4 bg-white dark:bg-secondary-800 border border-secondary-200 dark:border-secondary-700 rounded-lg hover:border-primary-300 dark:hover:border-primary-700 transition-all"
            >
              <div className="flex items-center gap-2 mb-2">
                <ChevronLeft className="w-4 h-4 text-primary-600 dark:text-primary-400" />
                <span className="text-xs font-medium text-secondary-500 dark:text-secondary-400 uppercase">
                  Previous
                </span>
              </div>
              <p className="font-semibold text-secondary-900 dark:text-white group-hover:text-primary-600 dark:group-hover:text-primary-400 transition-colors">
                {previousSurah.englishName}
              </p>
              <p className="text-sm text-secondary-600 dark:text-secondary-400">
                {previousSurah.name}
              </p>
            </Link>
          ) : (
            <div />
          )}

          <div className="p-4 bg-white dark:bg-secondary-800 border border-primary-200 dark:border-primary-700 rounded-lg">
            <p className="text-xs font-medium text-secondary-500 dark:text-secondary-400 uppercase mb-1">
              Currently Reading
            </p>
            <p className="font-semibold text-secondary-900 dark:text-white">
              {currentSurah.englishName}
            </p>
            <p className="text-sm text-primary-600 dark:text-primary-400">
              {currentSurah.number} of 114
            </p>
          </div>

          {nextSurah ? (
            <Link
              href={`/surah/${nextSurah.number}`}
              className="group p-4 bg-white dark:bg-secondary-800 border border-secondary-200 dark:border-secondary-700 rounded-lg hover:border-primary-300 dark:hover:border-primary-700 transition-all text-right"
            >
              <div className="flex items-center justify-end gap-2 mb-2">
                <span className="text-xs font-medium text-secondary-500 dark:text-secondary-400 uppercase">
                  Next
                </span>
                <ChevronRight className="w-4 h-4 text-primary-600 dark:text-primary-400" />
              </div>
              <p className="font-semibold text-secondary-900 dark:text-white group-hover:text-primary-600 dark:group-hover:text-primary-400 transition-colors">
                {nextSurah.englishName}
              </p>
              <p className="text-sm text-secondary-600 dark:text-secondary-400">
                {nextSurah.name}
              </p>
            </Link>
          ) : (
            <div />
          )}
        </div>
      </div>
    </div>
  );
}
