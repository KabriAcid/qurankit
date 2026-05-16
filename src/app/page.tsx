"use client";

import { HeroSection } from "@/components/home/hero-section";
import { SearchSection } from "@/components/home/search-section";
import { FeaturedSurahs } from "@/components/home/featured-surahs";
import { ContinueReading } from "@/components/home/continue-reading";

export default function Home() {
  return (
    <main className="min-h-screen">
      <HeroSection />
      <SearchSection />
      <ContinueReading />
      <FeaturedSurahs />
    </main>
  );
}
