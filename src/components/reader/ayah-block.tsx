"use client";

import { useState } from "react";
import { AyahWithTranslation } from "@/types/quran";
import { useReaderStore } from "@/store/reader-store";
import { Copy, Bookmark } from "lucide-react";
import { motion } from "framer-motion";

interface AyahBlockProps {
  ayah: AyahWithTranslation;
  surahNumber: number;
}

export function AyahBlock({ ayah }: AyahBlockProps) {
  const [copied, setCopied] = useState(false);
  const { bookmarks, addBookmark, removeBookmark } = useReaderStore();
  const isBookmarked = bookmarks.includes(ayah.number);

  const handleCopy = async () => {
    const text = `${ayah.text}\n\n${ayah.translation || ""}`;
    await navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <motion.div
      whileHover={{ x: 4 }}
      className="group p-6 bg-gradient-to-r from-secondary-50 to-transparent dark:from-secondary-900/50 dark:to-transparent rounded-lg border border-secondary-200 dark:border-secondary-800 hover:border-primary-300 dark:hover:border-primary-700 transition-all"
    >
      <div className="flex items-start justify-between gap-4 mb-4">
        <span className="flex-shrink-0 inline-flex items-center justify-center w-8 h-8 rounded-full bg-primary-100 dark:bg-primary-900/30 text-primary-600 dark:text-primary-400 font-semibold text-sm">
          {ayah.numberInSurah}
        </span>
        <div className="flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
          <button
            onClick={handleCopy}
            className="p-2 hover:bg-secondary-200 dark:hover:bg-secondary-700 rounded-lg transition-colors"
            title="Copy ayah"
          >
            <Copy className="w-4 h-4 text-secondary-600 dark:text-secondary-400" />
          </button>
          <button
            onClick={() =>
              isBookmarked
                ? removeBookmark(ayah.number)
                : addBookmark(ayah.number)
            }
            className="p-2 hover:bg-secondary-200 dark:hover:bg-secondary-700 rounded-lg transition-colors"
            title={isBookmarked ? "Remove bookmark" : "Add bookmark"}
          >
            <Bookmark
              className={`w-4 h-4 ${
                isBookmarked
                  ? "fill-primary-600 text-primary-600"
                  : "text-secondary-600 dark:text-secondary-400"
              }`}
            />
          </button>
        </div>
      </div>

      <div className="mb-6">
        <p className="text-arabic-lg ayah-text text-secondary-900 dark:text-white leading-relaxed mb-4">
          {ayah.text}
        </p>
        {copied && (
          <motion.span
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className="text-xs text-green-600 dark:text-green-400"
          >
            Copied to clipboard
          </motion.span>
        )}
      </div>

      <div className="divider-islamic my-4" />

      {ayah.translation && (
        <div className="mt-4">
          <p className="text-sm font-medium text-secondary-500 dark:text-secondary-400 mb-2">
            Translation
          </p>
          <p className="text-base leading-relaxed text-secondary-700 dark:text-secondary-300">
            {ayah.translation}
          </p>
        </div>
      )}
    </motion.div>
  );
}
