"use client";

import { useState, useMemo, useEffect } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { motion } from "framer-motion";
import { Search, X, SlidersHorizontal, ArrowUpDown, Network } from "lucide-react";
import Navbar from "@/src/components/layout/Navbar";
import Footer from "@/src/components/layout/Footer";
import SearchOverlay from "@/src/components/layout/SearchOverlay";
import { useGlossaryStore } from "@/src/store";
import { t } from "@/src/i18n";
import {
  allTerms,
  getCategoryInfo,
  CATEGORY_COLORS,
  getLocalizedTerm,
} from "@/src/lib/glossary";
import { searchGlossary } from "@/src/lib/search";
import type { Category, GlossaryTerm } from "@/src/types";

type SortMode = "alpha" | "connections";

export default function ExplorePage() {
  const searchParams = useSearchParams();
  const { locale } = useGlossaryStore();
  const categories = getCategoryInfo();

  const [query, setQuery] = useState("");
  const [selectedCat, setSelectedCat] = useState<Category | null>(
    (searchParams.get("category") as Category) || null
  );
  const [sortMode, setSortMode] = useState<SortMode>("connections");
  const [showFilters, setShowFilters] = useState(false);

  // Sync URL param
  useEffect(() => {
    const cat = searchParams.get("category") as Category | null;
    if (cat) setSelectedCat(cat);
  }, [searchParams]);

  const filteredTerms = useMemo(() => {
    let terms: GlossaryTerm[];

    if (query.length >= 2) {
      terms = searchGlossary(query);
    } else {
      terms = [...allTerms];
    }

    if (selectedCat) {
      terms = terms.filter((t) => t.category === selectedCat);
    }

    if (sortMode === "alpha") {
      terms.sort((a, b) => a.term.localeCompare(b.term));
    } else {
      terms.sort(
        (a, b) => (b.related?.length ?? 0) - (a.related?.length ?? 0)
      );
    }

    return terms;
  }, [query, selectedCat, sortMode]);

  return (
    <main className="relative min-h-screen">
      <Navbar />
      <SearchOverlay />

      {/* Background */}
      <div className="fixed inset-0 stars-bg pointer-events-none" />
      <div className="fixed inset-0 nebula-bg pointer-events-none opacity-50" />

      <div className="relative pt-28 pb-20 px-4">
        <div className="mx-auto max-w-7xl">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-8"
          >
            <h1 className="text-3xl sm:text-4xl font-bold text-white">
              {t(locale, "explore.title")}
            </h1>
            <p className="text-white/40 mt-2">
              {t(locale, "explore.subtitle")}
            </p>
          </motion.div>

          {/* Search + Controls */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="glass rounded-2xl p-4 mb-6"
          >
            {/* Search bar */}
            <div className="flex items-center gap-3">
              <Search size={18} className="text-[#9945FF] shrink-0" />
              <input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={t(locale, "explore.searchPlaceholder")}
                className="flex-1 bg-transparent text-white placeholder:text-white/30 outline-none text-sm"
              />
              {query && (
                <button
                  onClick={() => setQuery("")}
                  className="p-1 text-white/40 hover:text-white"
                >
                  <X size={16} />
                </button>
              )}
              <button
                onClick={() => setShowFilters(!showFilters)}
                className={`p-2 rounded-lg transition-colors ${
                  showFilters
                    ? "bg-[#9945FF]/20 text-[#9945FF]"
                    : "text-white/40 hover:text-white hover:bg-white/5"
                }`}
              >
                <SlidersHorizontal size={16} />
              </button>
              <button
                onClick={() =>
                  setSortMode((m) =>
                    m === "alpha" ? "connections" : "alpha"
                  )
                }
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-white/40 hover:text-white hover:bg-white/5 transition-colors text-xs"
              >
                <ArrowUpDown size={14} />
                {sortMode === "alpha"
                  ? t(locale, "explore.sortAlpha")
                  : t(locale, "explore.sortConnections")}
              </button>
            </div>

            {/* Category filters */}
            {showFilters && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: "auto", opacity: 1 }}
                className="mt-4 pt-4 border-t border-white/5"
              >
                <div className="flex flex-wrap gap-2">
                  <button
                    onClick={() => setSelectedCat(null)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors ${
                      !selectedCat
                        ? "bg-white/10 text-white"
                        : "text-white/40 hover:text-white hover:bg-white/5"
                    }`}
                  >
                    {t(locale, "explore.allCategories")}
                  </button>
                  {categories.map((cat) => (
                    <button
                      key={cat.id}
                      onClick={() =>
                        setSelectedCat(
                          selectedCat === cat.id ? null : cat.id
                        )
                      }
                      className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
                        selectedCat === cat.id
                          ? "text-white"
                          : "text-white/40 hover:text-white hover:bg-white/5"
                      }`}
                      style={
                        selectedCat === cat.id
                          ? {
                              backgroundColor: `${cat.color}20`,
                              color: cat.color,
                            }
                          : {}
                      }
                    >
                      <div
                        className="w-1.5 h-1.5 rounded-full"
                        style={{ backgroundColor: cat.color }}
                      />
                      {cat.label}
                      <span className="text-[10px] opacity-60">
                        {cat.count}
                      </span>
                    </button>
                  ))}
                </div>
              </motion.div>
            )}
          </motion.div>

          {/* Results count */}
          <div className="mb-4 text-xs text-white/30 font-mono">
            {t(locale, "explore.showingResults").replace(
              "{count}",
              filteredTerms.length.toString()
            )}
            {selectedCat && (
              <span className="ml-2">
                ·{" "}
                <button
                  onClick={() => setSelectedCat(null)}
                  className="text-[#9945FF] hover:underline"
                >
                  limpar filtro
                </button>
              </span>
            )}
          </div>

          {/* Term Grid */}
          {filteredTerms.length > 0 ? (
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3">
              {filteredTerms.map((term, i) => {
                const localized = getLocalizedTerm(term, locale);
                return (
                  <motion.div
                    key={term.id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: Math.min(i * 0.02, 0.5) }}
                  >
                    <Link
                      href={`/term/${term.id}`}
                      className="glass rounded-xl p-4 block group hover:scale-[1.02] transition-all h-full"
                    >
                      <div className="flex items-center gap-2 mb-2">
                        <div
                          className="w-2 h-2 rounded-full shrink-0"
                          style={{
                            backgroundColor:
                              CATEGORY_COLORS[term.category as Category],
                          }}
                        />
                        <span
                          className="text-[10px] font-mono uppercase tracking-wider truncate"
                          style={{
                            color:
                              CATEGORY_COLORS[term.category as Category],
                          }}
                        >
                          {term.category}
                        </span>
                        {term.related && term.related.length > 0 && (
                          <div className="ml-auto flex items-center gap-1 text-[10px] text-white/20">
                            <Network size={10} />
                            {term.related.length}
                          </div>
                        )}
                      </div>
                      <h3 className="text-sm font-semibold text-white group-hover:text-[#14F195] transition-colors">
                        {localized.term}
                      </h3>
                      <p className="text-xs text-white/35 mt-1.5 line-clamp-2 leading-relaxed">
                        {localized.definition}
                      </p>
                      {term.aliases && term.aliases.length > 0 && (
                        <div className="mt-2 flex flex-wrap gap-1">
                          {term.aliases.slice(0, 3).map((alias) => (
                            <span
                              key={alias}
                              className="px-1.5 py-0.5 rounded bg-white/5 text-[10px] text-white/30 font-mono"
                            >
                              {alias}
                            </span>
                          ))}
                        </div>
                      )}
                    </Link>
                  </motion.div>
                );
              })}
            </div>
          ) : (
            <div className="text-center py-20">
              <div className="text-4xl mb-4">🔭</div>
              <p className="text-white/40">{t(locale, "explore.noResults")}</p>
              <p className="text-white/20 text-sm mt-2">
                {t(locale, "explore.noResultsHint")}
              </p>
            </div>
          )}
        </div>
      </div>

      <Footer />
    </main>
  );
}
