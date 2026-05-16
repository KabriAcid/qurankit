"use client";

import { Suspense } from "react";
import { SearchPageClient } from "@/components/search/search-page-client";

export default function SearchPage() {
  return (
    <main className="min-h-screen">
      <Suspense fallback={<div className="container mx-auto p-8">Loading...</div>}>
        <SearchPageClient />
      </Suspense>
    </main>
  );
}
