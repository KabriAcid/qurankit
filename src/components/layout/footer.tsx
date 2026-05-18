export function Footer() {
  return (
    <footer className="border-t border-secondary-200 dark:border-secondary-800 bg-secondary-50 dark:bg-secondary-900 py-8">
      <div className="container max-w-7xl mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          <div>
            <h3 className="font-semibold text-secondary-900 dark:text-white mb-4">
              About
            </h3>
            <p className="text-sm text-secondary-600 dark:text-secondary-400">
              A premium, elegant Quran reading experience designed for spiritual contemplation and study.
            </p>
          </div>
          <div>
            <h3 className="font-semibold text-secondary-900 dark:text-white mb-4">
              Features
            </h3>
            <ul className="space-y-2 text-sm text-secondary-600 dark:text-secondary-400">
              <li>Arabic text rendering</li>
              <li>English translations</li>
              <li>Fast search</li>
              <li>Dark/Light themes</li>
            </ul>
          </div>
          <div>
            <h3 className="font-semibold text-secondary-900 dark:text-white mb-4">
              Data Source
            </h3>
            <p className="text-sm text-secondary-600 dark:text-secondary-400">
              Quran data provided by Al-Quran Cloud API
            </p>
          </div>
        </div>
        <div className="border-t border-secondary-200 dark:border-secondary-800 pt-8 text-center text-sm text-secondary-500 dark:text-secondary-400">
          <p>&copy; 2026 Quran Reader. Developed by <a href="https://github.com/KabriAcid" target="_blank" rel="noopener noreferrer" className="text-primary-600 hover:underline">KabriAcid</a>.</p>
          <a 
            href="https://github.com/KabriAcid/qurankit" 
            target="_blank" 
            rel="noopener noreferrer" 
            className="inline-block mt-2 text-secondary-400 hover:text-primary-500 transition-colors"
          >
            github.com/KabriAcid/qurankit
          </a>
        </div>
      </div>
    </footer>
  );
}
