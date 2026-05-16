import { create } from "zustand";
import { persist } from "zustand/middleware";
import { ReaderState } from "@/types/quran";

interface ReaderStore extends ReaderState {
  setCurrentSurah: (surah: number) => void;
  setCurrentAyah: (ayah: number) => void;
  addBookmark: (ayahNumber: number) => void;
  removeBookmark: (ayahNumber: number) => void;
  updateLastRead: (surah: number, ayah: number) => void;
}

export const useReaderStore = create<ReaderStore>()(
  persist(
    (set) => ({
      currentSurah: 1,
      currentAyah: 1,
      bookmarks: [],
      lastRead: undefined,
      setCurrentSurah: (surah) =>
        set({ currentSurah: surah, currentAyah: 1 }),
      setCurrentAyah: (ayah) => set({ currentAyah: ayah }),
      addBookmark: (ayahNumber) =>
        set((state) => ({
          bookmarks: Array.from(new Set([...state.bookmarks, ayahNumber])),
        })),
      removeBookmark: (ayahNumber) =>
        set((state) => ({
          bookmarks: state.bookmarks.filter((id) => id !== ayahNumber),
        })),
      updateLastRead: (surah, ayah) =>
        set({
          lastRead: { surah, ayah, timestamp: Date.now() },
        }),
    }),
    {
      name: "reader-store",
    }
  )
);
