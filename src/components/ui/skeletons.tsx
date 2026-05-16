export function SurahListSkeleton() {
  return (
    <div className="space-y-4">
      {Array.from({ length: 12 }).map((_, i) => (
        <div key={i} className="h-20 bg-secondary-200 dark:bg-secondary-800 rounded-lg animate-pulse" />
      ))}
    </div>
  );
}

export function ReaderSkeleton() {
  return (
    <div className="space-y-8 container max-w-4xl mx-auto px-4 py-8">
      <div className="h-12 bg-secondary-200 dark:bg-secondary-800 rounded-lg animate-pulse" />
      {Array.from({ length: 10 }).map((_, i) => (
        <div key={i} className="space-y-4">
          <div className="h-16 bg-secondary-200 dark:bg-secondary-800 rounded-lg animate-pulse" />
          <div className="h-12 bg-secondary-100 dark:bg-secondary-900 rounded-lg animate-pulse" />
        </div>
      ))}
    </div>
  );
}

export function SearchResultsSkeleton() {
  return (
    <div className="space-y-4">
      {Array.from({ length: 8 }).map((_, i) => (
        <div key={i} className="h-24 bg-secondary-200 dark:bg-secondary-800 rounded-lg animate-pulse" />
      ))}
    </div>
  );
}
