"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { FEATURED_SURAHS } from "@/constants/surahs";
import { ChevronRight } from "lucide-react";

export function FeaturedSurahs() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5 },
    },
  };

  return (
    <section className="py-16 md:py-20">
      <div className="container max-w-7xl mx-auto px-4">
        <div className="mb-12">
          <h2 className="text-4xl font-bold text-secondary-900 dark:text-white mb-2">
            Featured Surahs
          </h2>
          <div className="h-1 w-16 bg-primary-600 rounded-full" />
          <p className="text-secondary-600 dark:text-secondary-400 mt-4">
            Start your journey with these beloved chapters
          </p>
        </div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {FEATURED_SURAHS.map((surah) => (
            <motion.div
              key={surah.number}
              variants={itemVariants}
              whileHover={{ y: -4 }}
              className="group"
            >
              <Link
                href={`/surah/${surah.number}`}
                className="block p-6 bg-gradient-to-br from-primary-50 to-primary-100/50 dark:from-primary-950/30 dark:to-primary-900/20 rounded-xl border border-primary-200 dark:border-primary-800 hover:shadow-lg transition-all"
              >
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <h3 className="text-xl font-bold text-secondary-900 dark:text-white mb-1">
                      {surah.name}
                    </h3>
                    <p className="text-sm text-secondary-600 dark:text-secondary-400">
                      {surah.englishName}
                    </p>
                  </div>
                  <span className="flex items-center justify-center w-10 h-10 rounded-full bg-primary-600 text-white font-semibold group-hover:bg-primary-700 transition-colors">
                    {surah.number}
                  </span>
                </div>
                <div className="flex items-center gap-2 text-primary-600 dark:text-primary-400 group-hover:gap-3 transition-all">
                  <span className="text-sm font-medium">Read</span>
                  <ChevronRight className="w-4 h-4" />
                </div>
              </Link>
            </motion.div>
          ))}
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5, duration: 0.5 }}
          className="mt-12 text-center"
        >
          <Link
            href="/surahs"
            className="inline-block px-8 py-3 bg-secondary-900 dark:bg-secondary-100 text-white dark:text-secondary-900 font-semibold rounded-lg hover:bg-secondary-800 dark:hover:bg-secondary-200 transition-colors"
          >
            Browse All Surahs
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
