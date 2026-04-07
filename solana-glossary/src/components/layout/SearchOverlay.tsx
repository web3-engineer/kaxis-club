"use client";

import { useEffect, useRef, useState, useCallback } from "react";
import { useRouter } from "next/navigation";
import { Search, X, ArrowRight } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useGlossaryStore } from "@/src/store";
import { searchGlossary } from "@/src/lib/search";
import { CATEGORY_COLORS, getLocalizedTerm } from "@/src/lib/glossary";
import { t } from "@/src/i18n";
import type { GlossaryTerm, Category } from "@/src/types";

export default function SearchOverlay() {
  const router = useRouter();
  const { isSearchOpen, setSearchOpen, locale } = useGlossaryStore();
  const [query, setQuery] = useState("");
  const [results, setResults] = useState<GlossaryTerm[]>([]);
  const [selectedIndex, setSelectedIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);

  const handleSearch = useCallback(
    (q: string) => {
      setQuery(q);
      if (q.length >= 2) {
        const found = searchGlossary(q);
        setResults(found.slice(0, 12));
        setSelectedIndex(0);
      } else {
        setResults([]);
      }
    },
    []
  );

  const navigateToTerm = useCallback(
    (id: string) => {
      setSearchOpen(false);
      setQuery("");
      setResults([]);
      router.push(`/term/${id}`);
    },
    [router, setSearchOpen]
  );

  // Keyboard shortcuts
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === "k") {
        e.preventDefault();
        setSearchOpen(!isSearchOpen);
      }
      if (e.key === "Escape") {
        setSearchOpen(false);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isSearchOpen, setSearchOpen]);

  // Focus input on open
  useEffect(() => {
    if (isSearchOpen) {
      setTimeout(() => inputRef.current?.focus(), 100);
    } else {
      setQuery("");
      setResults([]);
    }
  }, [isSearchOpen]);

  // Keyboard navigation
  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setSelectedIndex((i) => Math.min(i + 1, results.length - 1));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setSelectedIndex((i) => Math.max(i - 1, 0));
    } else if (e.key === "Enter" && results[selectedIndex]) {
      navigateToTerm(results[selectedIndex].id);
    }
  };

  return (
    <AnimatePresence>
      {isSearchOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[100] flex items-start justify-center pt-[15vh]"
          onClick={() => setSearchOpen(false)}
        >
          {/* Backdrop */}
          <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" />

          {/* Search Panel */}
          <motion.div
            initial={{ opacity: 0, y: -20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -20, scale: 0.95 }}
            transition={{ type: "spring", damping: 25, stiffness: 300 }}
            className="relative w-full max-w-2xl mx-4 glass rounded-2xl overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Input */}
            <div className="flex items-center gap-3 px-6 py-4 border-b border-white/5">
              <Search size={20} className="text-[#9945FF] shrink-0" />
              <input
                ref={inputRef}
                value={query}
                onChange={(e) => handleSearch(e.target.value)}
                onKeyDown={handleKeyDown}
                placeholder={t(locale, "explore.searchPlaceholder")}
                className="flex-1 bg-transparent text-white text-lg placeholder:text-white/30 outline-none"
              />
              <button
                onClick={() => setSearchOpen(false)}
                className="shrink-0 p-1 text-white/40 hover:text-white transition-colors"
              >
                <X size={18} />
              </button>
            </div>

            {/* Results */}
            {results.length > 0 && (
              <div className="max-h-[50vh] overflow-y-auto py-2">
                {results.map((term, i) => {
                  const localized = getLocalizedTerm(term, locale);
                  return (
                    <button
                      key={term.id}
                      onClick={() => navigateToTerm(term.id)}
                      className={`w-full px-6 py-3 flex items-center gap-4 text-left transition-all ${
                        i === selectedIndex
                          ? "bg-[#9945FF]/10"
                          : "hover:bg-white/5"
                      }`}
                    >
                      <div
                        className="w-2 h-2 rounded-full shrink-0"
                        style={{
                          backgroundColor:
                            CATEGORY_COLORS[term.category as Category],
                        }}
                      />
                      <div className="flex-1 min-w-0">
                        <div className="text-sm font-medium text-white truncate">
                          {localized.term}
                        </div>
                        <div className="text-xs text-white/40 truncate mt-0.5">
                          {localized.definition.slice(0, 80)}…
                        </div>
                      </div>
                      <ArrowRight
                        size={14}
                        className="text-white/20 shrink-0"
                      />
                    </button>
                  );
                })}
              </div>
            )}

            {/* Empty state */}
            {query.length >= 2 && results.length === 0 && (
              <div className="px-6 py-12 text-center">
                <p className="text-white/40 text-sm">
                  {t(locale, "explore.noResults")}
                </p>
                <p className="text-white/20 text-xs mt-1">
                  {t(locale, "explore.noResultsHint")}
                </p>
              </div>
            )}

            {/* Hint */}
            <div className="px-6 py-3 border-t border-white/5 flex items-center justify-between text-[11px] text-white/20">
              <span>↑↓ para navegar · Enter para selecionar</span>
              <span>ESC para fechar</span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
