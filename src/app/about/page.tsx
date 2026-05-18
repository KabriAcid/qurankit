"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { GraduationCap, BookOpen, User, Calendar } from "lucide-react";

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-white dark:bg-secondary-950 transition-colors duration-500 py-12 px-4 font-sans">
      <div className="container max-w-3xl mx-auto">
        {/* Simple Newspaper Header */}
        <header className="border-b-2 border-secondary-900 dark:border-secondary-100 pb-4 mb-10 text-center">
          <motion.h1 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-6xl font-bold tracking-tight uppercase mb-1 text-secondary-900 dark:text-white"
          >
            The Scholar&apos;s Gazette
          </motion.h1>
          <div className="flex justify-between items-center text-[10px] md:text-xs border-y border-secondary-300 dark:border-secondary-800 py-1.5 uppercase tracking-widest text-secondary-500 dark:text-secondary-400">
            <span>Special Edition</span>
            <span className="font-bold">Project: QuranKit</span>
            <span>May 2026</span>
          </div>
        </header>

        {/* Hero Avatar Section - Now at Top */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
          className="mb-10"
        >
          <div className="relative w-32 h-32 md:w-40 md:h-40 mx-auto rounded-full overflow-hidden border-4 border-primary-600 dark:border-primary-500 shadow-xl mb-4 group">
            <Image
              src="/images/developer_portrait.png"
              alt="Abbas Muhammad"
              fill
              className="object-cover"
            />
          </div>
          <div className="text-center">
            <h2 className="text-2xl md:text-3xl font-bold text-secondary-900 dark:text-white">Abbas Muhammad</h2>
            <p className="text-primary-600 dark:text-primary-400 font-medium">Computer Scientist</p>
          </div>
        </motion.div>

        {/* Content Section */}
        <div className="space-y-10">
          <motion.article 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="prose prose-secondary dark:prose-invert max-w-none"
          >
            <h3 className="text-2xl md:text-3xl font-bold leading-tight mb-6 text-secondary-900 dark:text-white border-l-4 border-primary-600 pl-4">
              Local Visionary Unveils Next-Gen Spiritual Interface
            </h3>
            
            <div className="text-secondary-700 dark:text-secondary-300 space-y-4 leading-relaxed text-lg">
              <p>
                <span className="font-bold text-secondary-900 dark:text-white">KATSINA —</span> In a remarkable display of technical prowess and spiritual devotion, <span className="font-bold">Abbas Muhammad</span>, a final year Computer Science student, has launched a premium Quranic interface that sets new standards for digital religious engagement.
              </p>
              <p>
                Currently pursuing his degree at the <span className="font-semibold text-secondary-900 dark:text-white">College of Computing and Information Science</span>, Al-Qalam University Katsina, Muhammad has spent his tenure bridging the gap between ancient wisdom and modern software principles.
              </p>
              <p>
                Set to graduate in <span className="font-bold">July 2026</span>, Muhammad&apos;s project, dubbed &quot;QuranKit&quot;, serves as his final year submission. This endeavor signifies more than just a requirement; it&apos;s a testament to the high academic standards fostered under the guidance of his supervisor, <span className="font-bold text-primary-600">Dr. Abu Darma</span>.
              </p>
            </div>
          </motion.article>

          {/* Details Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-6 border-t border-secondary-200 dark:border-secondary-800">
            <div className="space-y-4">
              <h4 className="text-xs font-bold uppercase tracking-widest text-secondary-500">Academic Profile</h4>
              <ul className="space-y-3">
                <li className="flex items-center gap-3">
                  <User className="w-5 h-5 text-primary-600 flex-shrink-0" />
                  <div className="text-sm">
                    <p className="text-secondary-500 leading-none mb-1 uppercase text-[10px] font-bold">Author</p>
                    <p className="text-secondary-900 dark:text-white font-medium">Abbas Muhammad (KabriAcid)</p>
                  </div>
                </li>
                <li className="flex items-center gap-3">
                  <BookOpen className="w-5 h-5 text-primary-600 flex-shrink-0" />
                  <div className="text-sm">
                    <p className="text-secondary-500 leading-none mb-1 uppercase text-[10px] font-bold">Institution</p>
                    <p className="text-secondary-900 dark:text-white font-medium">Al-Qalam University Katsina</p>
                  </div>
                </li>
              </ul>
            </div>

            <div className="space-y-4">
              <h4 className="text-xs font-bold uppercase tracking-widest text-secondary-500">Project Stats</h4>
              <ul className="space-y-3">
                <li className="flex items-center gap-3">
                  <GraduationCap className="w-5 h-5 text-primary-600 flex-shrink-0" />
                  <div className="text-sm">
                    <p className="text-secondary-500 leading-none mb-1 uppercase text-[10px] font-bold">Supervisor</p>
                    <p className="text-secondary-900 dark:text-white font-medium">Dr. Abu Darma</p>
                  </div>
                </li>
                <li className="flex items-center gap-3">
                  <Calendar className="w-5 h-5 text-primary-600 flex-shrink-0" />
                  <div className="text-sm">
                    <p className="text-secondary-500 leading-none mb-1 uppercase text-[10px] font-bold">Graduation</p>
                    <p className="text-secondary-900 dark:text-white font-medium">July 2026</p>
                  </div>
                </li>
              </ul>
            </div>
          </div>

          {/* Quick Bio Section */}
          <motion.div 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="bg-secondary-50 dark:bg-secondary-900 p-8 rounded-2xl shadow-sm border border-secondary-200 dark:border-secondary-800"
          >
            <h4 className="font-bold uppercase text-xs text-primary-600 mb-4 tracking-widest">Personal Statement</h4>
            <p className="text-lg md:text-xl italic leading-relaxed text-secondary-800 dark:text-secondary-200 decoration-primary-500/20 underline decoration-4 underline-offset-8">
              &quot;As an aspiring computer scientist, I believe in the power of simple, effective design. My journey in software began with a curiosity for how systems operate, and blossomed into a passion for building platforms that serve the community and honor our heritage.&quot;
            </p>
          </motion.div>
        </div>

        {/* Simplified Decorative Footer */}
        <div className="mt-16 pt-8 border-t-2 border-double border-secondary-300 dark:border-secondary-800 flex justify-center items-center gap-4 text-xs font-bold text-secondary-400 tracking-[0.3em] uppercase">
          <span>AUK CCIS 2026</span>
          <span className="text-primary-600">•</span>
          <span>QuranKit Project</span>
          <span className="text-primary-600">•</span>
          <span>Final Year Thesis</span>
        </div>
      </div>
    </div>

  );
}
