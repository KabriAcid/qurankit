export interface Surah {
  number: number;
  name: string;
  englishName: string;
  englishNameTranslation: string;
  numberOfAyahs: number;
  revelationType: "Meccan" | "Medinan";
}

export interface Ayah {
  number: number;
  text: string;
  numberInSurah: number;
  juz: number;
  manzil: number;
  page: number;
  ruku: number;
  hizbQarter: number;
  sajdah: boolean | number;
}

export interface AyahWithTranslation extends Ayah {
  translation?: string;
  transliterationText?: string;
}

export interface SurahData {
  number: number;
  name: string;
  englishName: string;
  englishNameTranslation: string;
  numberOfAyahs: number;
  revelationType: "Meccan" | "Medinan";
  ayahs: AyahWithTranslation[];
}

export interface SearchResult {
  surahNumber: number;
  surahName: string;
  ayahNumber: number;
  ayahText: string;
  translation?: string;
  matchType: "surah" | "ayah" | "translation";
}

export interface ReaderState {
  currentSurah: number;
  currentAyah: number;
  bookmarks: number[];
  lastRead?: {
    surah: number;
    ayah: number;
    timestamp: number;
  };
}

export interface ApiResponse<T> {
  code: number;
  status: string;
  data: T;
}
