"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Sparkles, Zap, Network, BookOpen } from "lucide-react";
import Navbar from "@/src/components/layout/Navbar";
import Footer from "@/src/components/layout/Footer";
import SearchOverlay from "@/src/components/layout/SearchOverlay";
import { useGlossaryStore } from "@/src/store";
import { t } from "@/src/i18n";
import { allTerms, getCategoryInfo, CATEGORY_COLORS } from "@/src/lib/glossary";
import { getTopTerms } from "@/src/lib/search";
import type { Category } from "@/src/types";

// Count total connections
const totalConnections = allTerms.reduce(
  (acc, term) => acc + (term.related?.length ?? 0),
  0
);

const stagger = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1 } },
};

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" as const } },
};

export default function Home() {
  const { locale, setSearchOpen } = useGlossaryStore();
  const categories = getCategoryInfo();
  const topTerms = getTopTerms(8);

  return (
    <main className="relative min-h-screen overflow-hidden">
      <Navbar />
      <SearchOverlay />

      {/* ─── Background Effects ─────────────────────────── */}
      <div className="fixed inset-0 stars-bg pointer-events-none" />
      <div className="fixed inset-0 nebula-bg pointer-events-none" />
      <div className="fixed inset-0 grid-bg pointer-events-none opacity-50" />

      {/* ─── Animated Orbs ──────────────────────────────── */}
      <div className="fixed top-1/4 left-1/4 w-[600px] h-[600px] rounded-full bg-[#9945FF]/5 blur-[120px] animate-pulse-glow pointer-events-none" />
      <div className="fixed bottom-1/4 right-1/4 w-[500px] h-[500px] rounded-full bg-[#14F195]/5 blur-[100px] animate-pulse-glow pointer-events-none" style={{ animationDelay: "1.5s" }} />

      {/* ─── Hero Section ───────────────────────────────── */}
      <section className="relative pt-32 pb-20 sm:pt-40 sm:pb-32 px-4">
        <div className="mx-auto max-w-6xl">
          <motion.div
            variants={stagger}
            initial="hidden"
            animate="visible"
            className="text-center"
          >
            {/* Badge */}
            <motion.div variants={fadeUp} className="flex justify-center mb-8">
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass text-xs font-mono text-[#14F195] tracking-wide">
                <Sparkles size={12} />
                {t(locale, "hero.badge")}
              </div>
            </motion.div>

            {/* Title */}
            <motion.h1
              variants={fadeUp}
              className="text-5xl sm:text-7xl lg:text-8xl font-bold tracking-tight leading-[1.05]"
            >
              <span className="text-white">{t(locale, "hero.title")}</span>
              <br />
              <span className="gradient-text">{t(locale, "hero.titleAccent")}</span>
            </motion.h1>

            {/* Subtitle */}
            <motion.p
              variants={fadeUp}
              className="mt-6 text-lg sm:text-xl text-white/50 max-w-2xl mx-auto leading-relaxed"
            >
              {t(locale, "hero.subtitle")}
            </motion.p>

            {/* CTAs */}
            <motion.div
              variants={fadeUp}
              className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4"
            >
              <Link
                href="/explore"
                className="group flex items-center gap-2 px-8 py-4 rounded-2xl bg-gradient-to-r from-[#9945FF] to-[#14F195] text-white font-semibold text-base hover:scale-105 transition-all shadow-lg shadow-[#9945FF]/20"
              >
                {t(locale, "hero.cta")}
                <ArrowRight
                  size={18}
                  className="group-hover:translate-x-1 transition-transform"
                />
              </Link>
              <Link
                href="/universe"
                className="flex items-center gap-2 px-8 py-4 rounded-2xl glass text-white/80 font-medium text-base hover:text-white hover:bg-white/5 transition-all"
              >
                <Network size={18} />
                {t(locale, "hero.ctaSecondary")}
              </Link>
            </motion.div>

            {/* Quick Search */}
            <motion.div variants={fadeUp} className="mt-8">
              <button
                onClick={() => setSearchOpen(true)}
                className="inline-flex items-center gap-3 px-6 py-3 rounded-xl glass text-white/30 text-sm hover:text-white/50 hover:border-[#9945FF]/30 transition-all cursor-text"
              >
                <span>🔍</span>
                <span>{t(locale, "explore.searchPlaceholder")}</span>
                <kbd className="ml-4 px-2 py-0.5 rounded bg-white/5 text-[10px] font-mono">⌘K</kbd>
              </button>
            </motion.div>
          </motion.div>

          {/* ─── Stats ──────────────────────────────────── */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6, duration: 0.8 }}
            className="mt-20 grid grid-cols-2 sm:grid-cols-4 gap-4 max-w-3xl mx-auto"
          >
            {[
              { value: "1001", label: t(locale, "hero.stats.terms"), icon: BookOpen },
              { value: "14", label: t(locale, "hero.stats.categories"), icon: Network },
              { value: totalConnections.toString(), label: t(locale, "hero.stats.connections"), icon: Zap },
              { value: "3", label: t(locale, "hero.stats.languages"), icon: Sparkles },
            ].map((stat, i) => {
              const Icon = stat.icon;
              return (
                <div
                  key={i}
                  className="glass rounded-2xl p-5 text-center group hover:border-[#9945FF]/30 transition-all"
                >
                  <Icon
                    size={18}
                    className="mx-auto mb-2 text-[#9945FF]/60 group-hover:text-[#14F195] transition-colors"
                  />
                  <div className="text-2xl sm:text-3xl font-bold text-white">
                    {stat.value}
                  </div>
                  <div className="text-xs text-white/40 mt-1 font-medium uppercase tracking-wider">
                    {stat.label}
                  </div>
                </div>
              );
            })}
          </motion.div>
        </div>
      </section>

      {/* ─── Categories Preview ─────────────────────────── */}
      <section className="relative py-20 px-4">
        <div className="mx-auto max-w-6xl">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl sm:text-4xl font-bold text-white">
              14 Categorias
            </h2>
            <p className="text-white/40 mt-3 max-w-lg mx-auto">
              De Core Protocol a AI/ML — todo o ecossistema Solana organizado e conectado.
            </p>
          </motion.div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-7 gap-3">
            {categories.map((cat, i) => (
              <motion.div
                key={cat.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05 }}
              >
                <Link
                  href={`/explore?category=${cat.id}`}
                  className="glass rounded-xl p-4 block text-center group hover:scale-105 transition-all"
                  style={{
                    borderColor: `${cat.color}20`,
                  }}
                >
                  <div
                    className="w-3 h-3 rounded-full mx-auto mb-3"
                    style={{ backgroundColor: cat.color }}
                  />
                  <div className="text-xs font-medium text-white/70 group-hover:text-white transition-colors leading-tight">
                    {cat.label}
                  </div>
                  <div
                    className="text-[10px] font-mono mt-1.5"
                    style={{ color: cat.color }}
                  >
                    {cat.count} termos
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── Featured Terms ─────────────────────────────── */}
      <section className="relative py-20 px-4">
        <div className="mx-auto max-w-6xl">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl sm:text-4xl font-bold text-white">
              Termos em Destaque
            </h2>
            <p className="text-white/40 mt-3 max-w-lg mx-auto">
              Os conceitos mais conectados do ecossistema Solana.
            </p>
          </motion.div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {topTerms.map((term, i) => (
              <motion.div
                key={term.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
              >
                <Link
                  href={`/term/${term.id}`}
                  className="glass rounded-2xl p-5 block group hover:scale-[1.02] transition-all h-full"
                >
                  <div className="flex items-center gap-2 mb-3">
                    <div
                      className="w-2 h-2 rounded-full"
                      style={{
                        backgroundColor:
                          CATEGORY_COLORS[term.category as Category],
                      }}
                    />
                    <span
                      className="text-[10px] font-mono uppercase tracking-wider"
                      style={{
                        color: CATEGORY_COLORS[term.category as Category],
                      }}
                    >
                      {term.category}
                    </span>
                  </div>
                  <h3 className="text-sm font-semibold text-white group-hover:text-[#14F195] transition-colors">
                    {term.term}
                  </h3>
                  <p className="text-xs text-white/40 mt-2 line-clamp-3 leading-relaxed">
                    {term.definition}
                  </p>
                  {term.related && (
                    <div className="mt-3 text-[10px] text-white/20 font-mono">
                      {term.related.length} {t(locale, "term.connections")}
                    </div>
                  )}
                </Link>
              </motion.div>
            ))}
          </div>

          <div className="text-center mt-10">
            <Link
              href="/explore"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl glass text-white/60 text-sm font-medium hover:text-white hover:border-[#9945FF]/30 transition-all"
            >
              Ver todos os 1001 termos
              <ArrowRight size={14} />
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}