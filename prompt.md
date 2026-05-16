# AI Builder Prompt — Premium Quran Reader Web App (Next.js)

Build a production-ready Quran Reader web application inspired by [Quran.com](https://quran.com?utm_source=chatgpt.com) using modern engineering standards, premium UI principles, reusable architecture, and clean scalable code.

This is a lightweight Quran platform focused ONLY on core Quran-reading functionality and must NOT become an overengineered Islamic ecosystem.

The application must feel modern, elegant, calm, spiritual, responsive, and highly polished.

---

# Core Objective

Develop a responsive Quran Reader web application where users can:

* Browse Surahs
* Read Ayats in Arabic
* View English translations
* Search Quran content
* Navigate smoothly between Surahs/Ayats
* Switch between dark/light themes
* Enjoy a premium reading experience

The app should visually feel inspired by Quran.com while remaining simpler and cleaner.

---

# Tech Stack

Use ONLY modern production-grade tooling.

## Framework

* Next.js 15+ (App Router)
* TypeScript

## Styling

* TailwindCSS
* tailwind-merge
* clsx
* CSS variables for theming

## State/Data

* TanStack Query
* Zustand (only if truly necessary)

## UI Utilities

* shadcn/ui
* lucide-react
* Framer Motion

## Code Quality

* ESLint
* Prettier
* Strict TypeScript
* Fully typed APIs/components

---

# Architecture Requirements

This MUST be built with scalable architecture and proper componentization.

Avoid:

* giant files
* repeated code
* hardcoded UI logic
* tightly coupled components
* inline unmaintainable logic

Use:

* reusable UI components
* isolated business logic
* hooks
* utility functions
* constants
* clean folder structure

---

# Required Folder Structure

Use a clean scalable structure similar to:

```txt
src/
 ├── app/
 ├── components/
 │    ├── ui/
 │    ├── quran/
 │    ├── layout/
 │    ├── search/
 │    └── shared/
 │
 ├── hooks/
 ├── lib/
 ├── services/
 ├── providers/
 ├── store/
 ├── types/
 ├── utils/
 ├── constants/
 └── styles/
```

---

# API Architecture

IMPORTANT:
Do NOT call external Quran APIs directly from frontend components.

Instead:

Create internal Next.js API route handlers that act as a proxy layer.

Example:

```txt
Frontend
   ↓
/api/quran/surah/[id]
   ↓
External Quran API
```

Benefits:

* cleaner architecture
* easier future expansion
* caching opportunities
* better error handling
* production readiness

---

# External API

Primary API:
Use Quran Foundation API if available.

Fallback:
AlQuran Cloud API.

The app should gracefully handle:

* API failures
* loading states
* slow responses
* empty results

Never crash UI.

---

# Rendering Strategy

Use:

## Unicode Arabic Rendering

NOT SVG.
NOT image rendering.

Requirements:

* selectable text
* searchable text
* copyable text
* proper RTL support

Use premium Quran-compatible Arabic fonts.

Recommended:

* Uthmanic Hafs
* Amiri Quran
* Scheherazade New

---

# Typography System

## Arabic Typography

Requirements:

* beautiful spacing
* proper line-height
* responsive scaling
* clean ligatures
* readable ayah spacing

Arabic text should feel immersive and elegant.

---

## English Typography

Use modern clean fonts such as:

* Inter
* Geist

Maintain strong readability.

---

# UI / UX Direction

The design must feel:

* premium
* calm
* elegant
* spiritual
* modern
* uncluttered

Inspired by:

* Quran.com
* modern editorial interfaces
* premium reading applications

---

# Islamic Design Language

Subtly incorporate:

* Islamic geometric patterns
* soft decorative dividers
* elegant gradients
* ornamental accents

Avoid:

* tacky mosque graphics
* over-decoration
* noisy patterns

Patterns must remain subtle and sophisticated.

---

# Color Palette

Use a refined Islamic-inspired palette.

## Light Theme

* Warm whites
* Soft emerald/green accents
* Elegant neutrals

## Dark Theme

* Deep charcoal backgrounds
* Muted emerald highlights
* Soft contrast

Avoid oversaturated colors.

---

# Theme System

Implement:

* Light mode
* Dark mode
* System theme detection

Theme switching must:

* persist preference
* animate smoothly
* avoid flickering

---

# Responsive Design

The app MUST be fully responsive.

Support:

* mobile
* tablet
* desktop
* ultra-wide

Mobile experience is extremely important.

Arabic text must:

* wrap correctly
* maintain readability
* avoid overflow issues

---

# Required Pages

## Home

* Hero section
* Search bar
* Featured Surahs
* Continue reading section (local storage)
* Elegant Islamic-inspired layout

---

## Surah Listing

* All Surahs
* Search/filter
* Metadata display
* Smooth hover effects

---

## Reader Page

Core experience.

Features:

* Arabic ayah rendering
* English translation
* Ayah numbers
* Responsive reading width
* Beautiful spacing
* Sticky navigation/header
* Smooth scrolling

---

## Search Page

Search across:

* Surah names
* Ayah Arabic text
* English translations

Requirements:

* debounced search
* loading states
* empty states
* highlighted matches

---

# Reader Experience Requirements

The reader page is the most important screen.

Requirements:

* immersive reading feel
* generous whitespace
* elegant typography hierarchy
* optimized line length
* premium spacing rhythm

Ayah cards/rows should:

* animate subtly
* support hover states
* feel tactile but minimal

---

# Componentization Requirements

Create reusable components such as:

```txt
QuranLayout
SurahCard
AyahBlock
AyahNumber
ReaderHeader
ThemeToggle
SearchInput
SearchResults
LoadingSkeleton
ErrorState
EmptyState
PatternBackground
SectionHeading
ResponsiveSidebar
```

Components must:

* be reusable
* typed properly
* support variants where necessary
* avoid duplication

---

# Motion & Animations

Use Framer Motion subtly.

Allowed:

* fade transitions
* smooth hover states
* page transitions
* theme transitions
* staggered reveals

Avoid:

* flashy animations
* excessive movement
* distracting effects

Performance first.

---

# Performance Requirements

Optimize heavily.

Requirements:

* lazy loading
* route-based code splitting
* optimized font loading
* memoization where appropriate
* skeleton loading states

Avoid:

* unnecessary re-renders
* large client bundles
* hydration issues

---

# Accessibility

Ensure:

* semantic HTML
* keyboard navigation
* proper contrast ratios
* screen-reader support
* focus states

---

# Search Requirements

Implement intelligent search UX.

Features:

* debounced input
* instant feedback
* highlighted search terms
* loading indicators
* no laggy experience

---

# Error Handling

Implement production-grade handling.

Include:

* API error states
* fallback UIs
* retry options
* graceful degradation

Never expose ugly raw errors.

---

# Coding Standards

CRITICAL:
This project must NOT look AI-generated or amateurish.

Requirements:

* production-ready architecture
* maintainable code
* no giant components
* no duplicated logic
* no hardcoded magic values
* proper abstractions
* scalable patterns

Use:

* constants
* utility helpers
* custom hooks
* typed service layers

---

# Important Constraints

DO NOT:

* use dummy placeholder architecture
* generate poor folder structures
* create bloated files
* use low-quality typography
* overcomplicate backend systems
* add authentication
* add admin dashboards
* add unnecessary features

This is a clean focused Quran Reader.

---

# Final Deliverable Expectations

Generate:

* full Next.js application
* production-quality code
* polished UI
* responsive layouts
* reusable components
* scalable architecture
* maintainable codebase
* proper loading/error states
* premium reading experience

The result should feel like a modern professionally engineered Quran platform suitable for a high-quality final-year software engineering project.
