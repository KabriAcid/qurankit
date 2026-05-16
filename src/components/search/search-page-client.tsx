"use client";

import { useSearchParams } from "next/navigation";
import { useSearch } from "@/hooks/use-quran";
import { Input } from "@/components/ui/input";
import { SearchResults } from "./search-results";
import { motion } from "framer-motion";
import { useState, useEffect } from "react";
import { Search as SearchIcon } from "lucide-react";

export function SearchPageClient() {
  const searchParams = useSearchParams();
  const initialQuery = searchParams.get("q") || "";
  const [query, setQuery] = useState(initialQuery);
  const [debouncedQuery, setDebouncedQuery] = useState(initialQuery);
  const { data: results, isLoading } = useSearch(debouncedQuery);

  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedQuery(query);
    }, 300);
    return () => clearTimeout(timer);
  }, [query]);

  return (
    <div className="min-h-screen container max-w-4xl mx-auto px-4 py-8">
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="mb-8"
      >
        <h1 className="text-4xl font-bold text-secondary-900 dark:text-white mb-4">
          Search Quran
        </h1>
        <div className="relative flex items-center">
          <SearchIcon className="absolute left-4 w-5 h-5 text-secondary-500 pointer-events-none" />
          <Input
            type="text"
            placeholder="Search surahs, ayahs, or translations..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            autoFocus
            className="pl-12"
          />
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.1, duration: 0.5 }}
      >
        {debouncedQuery && (
          <div className="mb-6">
            <p className="text-sm text-secondary-600 dark:text-secondary-400">
              {isLoading
                ? "Searching..."
                : results && results.length > 0
                  ? `Found ${results.length} results for "${debouncedQuery}"`
                  : `No results found for "${debouncedQuery}"`}
            </p>
          </div>
        )}

        {isLoading && (
          <div className="space-y-4">
            {Array.from({ length: 5 }).map((_, i) => (
              <div
                key={i}
                className="h-20 bg-secondary-200 dark:bg-secondary-800 rounded-lg animate-pulse"
              />
            ))}
          </div>
        )}

        {!isLoading && results && <SearchResults results={results} query={debouncedQuery} />}

        {!debouncedQuery && (
          <div className="text-center py-16">
            <p className="text-secondary-600 dark:text-secondary-400 text-lg">
              Enter a search query to find verses
            </p>
          </div>
        )}
      </motion.div>
    </div>
  );
}
