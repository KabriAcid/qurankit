"use client";

import { Suspense } from "react";
import { SurahList } from "@/components/surahs/surah-list";
import { SurahListSkeleton } from "@/components/ui/skeletons";

export default function SurahsPage() {
  return (
    <main className="min-h-screen">
      <div className="container max-w-6xl mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-4xl font-bold mb-2 text-secondary-900 dark:text-white">
            All Surahs
          </h1>
          <p className="text-secondary-600 dark:text-secondary-400">
            Browse all chapters of the Quran
          </p>
        </div>
        <Suspense fallback={<SurahListSkeleton />}>
          <SurahList />
        </Suspense>
      </div>
    </main>
  );
}
