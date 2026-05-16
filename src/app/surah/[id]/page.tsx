import { Suspense } from "react";
import { ReaderPage } from "@/components/reader/reader-page";
import { ReaderSkeleton } from "@/components/ui/skeletons";

interface SurahPageProps {
  params: Promise<{ id: string }>;
}

export default async function SurahPage({ params }: SurahPageProps) {
  const { id } = await params;

  return (
    <main className="min-h-screen">
      <Suspense fallback={<ReaderSkeleton />}>
        <ReaderPage surahId={id} />
      </Suspense>
    </main>
  );
}
