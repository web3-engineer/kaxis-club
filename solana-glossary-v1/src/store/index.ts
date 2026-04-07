import { create } from "zustand";
import type { Category, Locale, ViewMode } from "@/src/types";

interface GlossaryStore {
  // Search / Filter
  searchQuery: string;
  setSearchQuery: (q: string) => void;
  selectedCategory: Category | null;
  setSelectedCategory: (c: Category | null) => void;

  // Locale
  locale: Locale;
  setLocale: (l: Locale) => void;

  // View mode
  viewMode: ViewMode;
  setViewMode: (m: ViewMode) => void;

  // UI states
  isSearchOpen: boolean;
  setSearchOpen: (open: boolean) => void;
  
  // 3D
  hoveredNodeId: string | null;
  setHoveredNodeId: (id: string | null) => void;
  focusedNodeId: string | null;
  setFocusedNodeId: (id: string | null) => void;
}

export const useGlossaryStore = create<GlossaryStore>((set) => ({
  searchQuery: "",
  setSearchQuery: (searchQuery) => set({ searchQuery }),
  selectedCategory: null,
  setSelectedCategory: (selectedCategory) => set({ selectedCategory }),

  locale: "pt",
  setLocale: (locale) => set({ locale }),

  viewMode: "explore",
  setViewMode: (viewMode) => set({ viewMode }),

  isSearchOpen: false,
  setSearchOpen: (isSearchOpen) => set({ isSearchOpen }),

  hoveredNodeId: null,
  setHoveredNodeId: (hoveredNodeId) => set({ hoveredNodeId }),
  focusedNodeId: null,
  setFocusedNodeId: (focusedNodeId) => set({ focusedNodeId }),
}));
