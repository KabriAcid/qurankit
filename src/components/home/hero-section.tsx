"use client";

import { motion } from "framer-motion";

export function HeroSection() {
  return (
    <section className="relative overflow-hidden py-16 md:py-24 pattern-background">
      <div className="absolute inset-0 bg-gradient-to-br from-primary-50 to-transparent dark:from-primary-950/30 dark:to-transparent pointer-events-none" />

      <div className="relative container max-w-7xl mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center"
        >
          <p className="text-primary-600 dark:text-primary-400 font-semibold mb-4 text-sm tracking-wider uppercase">
            Welcome
          </p>
          <h1 className="text-5xl md:text-6xl font-bold text-secondary-900 dark:text-white mb-6 leading-tight">
            Experience the <span className="text-primary-600 dark:text-primary-400">Quran</span> with Clarity
          </h1>
          <p className="text-lg md:text-xl text-secondary-600 dark:text-secondary-300 max-w-2xl mx-auto mb-8 leading-relaxed">
            A premium reading experience designed for contemplation and study. Read Arabic text, access translations, and search across the entire Quran.
          </p>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3, duration: 0.6 }}
            className="flex flex-col sm:flex-row gap-4 justify-center items-center"
          >
            <button className="px-8 py-3 bg-primary-600 text-white font-semibold rounded-lg hover:bg-primary-700 transition-colors shadow-lg hover:shadow-xl">
              Start Reading
            </button>
            <button className="px-8 py-3 border-2 border-primary-600 text-primary-600 dark:text-primary-400 font-semibold rounded-lg hover:bg-primary-50 dark:hover:bg-primary-950/20 transition-colors">
              Browse All Surahs
            </button>
          </motion.div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.4, duration: 0.6 }}
          className="mt-16 text-center text-arabic-base ayah-text text-secondary-700 dark:text-secondary-300 leading-relaxed max-w-3xl mx-auto"
        >
          <span className="block text-lg md:text-2xl mb-4 opacity-80">
            بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ
          </span>
          <span className="text-sm text-secondary-500 dark:text-secondary-400 block">
            In the Name of Allah, the Most Gracious, the Most Merciful
          </span>
        </motion.div>
      </div>
    </section>
  );
}
