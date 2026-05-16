# Premium Quran Reader

A beautifully designed, production-ready Quran reading web application built with Next.js, TailwindCSS, and Framer Motion. The app provides an elegant, spiritual reading experience with support for Arabic text, English translations, search functionality, and dark/light themes.

## Features

- **Responsive Design**: Optimized for mobile, tablet, and desktop
- **Premium UI**: Islamic-inspired geometric patterns and elegant typography
- **Arabic Rendering**: High-quality Arabic text with proper RTL support
- **Dual Language**: Arabic verses with English translations
- **Fast Search**: Debounced search across Quran content
- **Theme Support**: Light/Dark mode with system preference detection
- **Bookmarking**: Save favorite verses locally
- **Continue Reading**: Resume from your last read position
- **Performance Optimized**: Code splitting, lazy loading, optimized fonts

## Tech Stack

- **Framework**: Next.js 15 with App Router
- **Language**: TypeScript
- **Styling**: TailwindCSS with custom Islamic patterns
- **State Management**: Zustand for reader state
- **Data Fetching**: TanStack Query
- **Animations**: Framer Motion
- **Icons**: Lucide React
- **API**: Al-Quran Cloud API

## Getting Started

### Prerequisites

- Node.js 18+ 
- npm or yarn

### Installation

```bash
npm install
```

### Development

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Build

```bash
npm run build
npm start
```

## Project Structure

```
src/
├── app/              # Next.js app router pages
├── components/
│   ├── ui/          # Reusable UI components
│   ├── layout/      # Layout components
│   ├── home/        # Home page sections
│   ├── reader/      # Reader page components
│   ├── surahs/      # Surah listing
│   └── search/      # Search functionality
├── hooks/           # Custom React hooks
├── services/        # API service layer
├── store/           # Zustand state management
├── types/           # TypeScript types
├── utils/           # Utility functions
├── constants/       # App constants
├── styles/          # Global styles
└── providers/       # React providers
```

## Pages

- **Home** (`/`): Hero section, search, featured surahs, continue reading
- **All Surahs** (`/surahs`): Browse and filter all chapters
- **Reader** (`/surah/[id]`): Read individual surahs with translations
- **Search** (`/search`): Search across all Quran content

## Features in Detail

### Premium Design

- Islamic geometric patterns as subtle backgrounds
- Elegant gradient accents in emerald green
- Smooth transitions and micro-interactions
- Professional typography hierarchy
- Responsive spacing system

### Reading Experience

- Immersive ayah layout with generous whitespace
- Bookmarking functionality with persistent storage
- Copy ayah text to clipboard
- Ayah navigation with previous/next surah links
- Sticky header with surah information

### Performance

- Server-side rendering with Next.js
- Client-side caching with React Query
- Optimized image and font loading
- Code splitting by route
- Skeleton loading states

## Data Source

The app uses the [Al-Quran Cloud API](https://alquran.cloud/api) for Quran content, providing:
- Complete Quranic text in Arabic
- Multiple English translations
- Accurate verse numbering and metadata

## Customization

### Colors

Edit `tailwind.config.ts` to customize the color palette:

```typescript
colors: {
  primary: { /* Emerald green */ },
  secondary: { /* Neutral grays */ },
  accent: { /* Warm gold */ },
}
```

### Fonts

Arabic text uses "Amiri Quran" font loaded from Google Fonts. Modify in `src/app/layout.tsx`.

### API Endpoint

Change the API endpoint in `src/constants/surahs.ts`:

```typescript
QURAN_API_ENDPOINT = "https://api.alquran.cloud/v1"
```

## Accessibility

- Semantic HTML structure
- Keyboard navigation support
- Proper heading hierarchy
- Color contrast ratios > 4.5:1
- Focus visible states
- Screen reader support

## Browser Support

- Chrome/Edge 90+
- Firefox 88+
- Safari 14+
- Mobile browsers (iOS Safari, Chrome Mobile)

## License

This project is open source and available under the MIT License.

## Credits

- Quran data: [Al-Quran Cloud API](https://alquran.cloud/)
- Arabic font: [Amiri Quran](https://www.amirifont.org/)
- Icons: [Lucide React](https://lucide.dev/)
- Animations: [Framer Motion](https://www.framer.com/motion/)

## Support

For issues, questions, or suggestions, please open an issue on GitHub.
