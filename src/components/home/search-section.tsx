"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import { Search } from "lucide-react";

export function SearchSection() {
  const [query, setQuery] = useState("");
  const router = useRouter();

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (query.trim()) {
      router.push(`/search?q=${encodeURIComponent(query)}`);
    }
  };

  return (
    <section className="py-12 md:py-16 bg-secondary-50 dark:bg-secondary-900">
      <div className="container max-w-4xl mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-center mb-8"
        >
          <h2 className="text-3xl font-bold text-secondary-900 dark:text-white mb-2">
            Search the Quran
          </h2>
          <p className="text-secondary-600 dark:text-secondary-400">
            Find verses by keyword or surah name
          </p>
        </motion.div>

        <motion.form
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.1, duration: 0.5 }}
          onSubmit={handleSearch}
          className="flex flex-col sm:flex-row gap-3"
        >
          <Input
            type="text"
            placeholder="Search surahs, ayahs, or translations..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="flex-1"
          />
          <Button
            type="submit"
            className="flex items-center justify-center gap-2 px-8"
          >
            <Search className="w-4 h-4" />
            <span className="hidden sm:inline">Search</span>
          </Button>
        </motion.form>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2, duration: 0.5 }}
          className="mt-6 flex flex-wrap gap-2 justify-center"
        >
          <span className="text-sm text-secondary-600 dark:text-secondary-400">
            Quick search:
          </span>
          {["Ayat Al-Kursi", "Al-Fatiha", "Surah Ar-Rahman"].map((term) => (
            <Link
              key={term}
              href={`/search?q=${encodeURIComponent(term)}`}
              className="px-3 py-1 text-sm bg-white dark:bg-secondary-800 text-primary-600 dark:text-primary-400 rounded-full hover:bg-primary-50 dark:hover:bg-primary-950/30 transition-colors border border-primary-200 dark:border-primary-800"
            >
              {term}
            </Link>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
