"use client";

import { use } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { motion } from "framer-motion";
import {
  ArrowLeft,
  Network,
  Tag,
  BookOpen,
  Sparkles,
  ExternalLink,
  Globe,
  FileCode,
  GitBranch,
  AtSign,
} from "lucide-react";
import Navbar from "@/src/components/layout/Navbar";
import Footer from "@/src/components/layout/Footer";
import SearchOverlay from "@/src/components/layout/SearchOverlay";
import { useGlossaryStore } from "@/src/store";
import { t } from "@/src/i18n";
import {
  getEnrichedTerm,
  CATEGORY_COLORS,
  getLocalizedTerm,
  getTermsByCategory,
} from "@/src/lib/glossary";
import { getExternalLinks, hasExternalLinks } from "@/src/lib/external-links";
import type { Category } from "@/src/types";

function getLinkIcon(type: string) {
  switch (type) {
    case "official":
      return Globe;
    case "docs":
      return FileCode;
    case "github":
      return GitBranch;
    case "twitter":
      return AtSign;
    case "superteam":
      return Sparkles;
    default:
      return ExternalLink;
  }
}

function getLinkColor(type: string) {
  switch (type) {
    case "official":
      return "#14F195";
    case "docs":
      return "#00D1FF";
    case "github":
      return "#8B5CF6";
    case "twitter":
      return "#1DA1F2";
    case "superteam":
      return "#9945FF";
    default:
      return "#888";
  }
}

interface PageProps {
  params: Promise<{ slug: string }>;
}

export default function TermPage({ params }: PageProps) {
  const { slug } = use(params);
  const { locale } = useGlossaryStore();
  const enriched = getEnrichedTerm(slug);

  if (!enriched) {
    notFound();
  }

  const localized = getLocalizedTerm(enriched, locale);
  const categoryColor = CATEGORY_COLORS[enriched.category as Category];
  const externalLinks = getExternalLinks(slug);
  const hasLinks = externalLinks.length > 0;

  // Get sibling terms from same category (for "explore more")
  const siblings = getTermsByCategory(enriched.category)
    .filter((t) => t.id !== enriched.id)
    .slice(0, 4);

  return (
    <main className="relative min-h-screen">
      <Navbar />
      <SearchOverlay />

      {/* Background */}
      <div className="fixed inset-0 stars-bg pointer-events-none" />
      <div className="fixed inset-0 nebula-bg pointer-events-none opacity-30" />

      {/* Category glow */}
      <div
        className="fixed top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] rounded-full blur-[150px] opacity-10 pointer-events-none"
        style={{ backgroundColor: categoryColor }}
      />

      <div className="relative pt-28 pb-20 px-4">
        <div className="mx-auto max-w-4xl">
          {/* Back */}
          <motion.div
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
          >
            <Link
              href="/explore"
              className="inline-flex items-center gap-2 text-white/40 hover:text-white text-sm transition-colors mb-8"
            >
              <ArrowLeft size={16} />
              {t(locale, "term.backToExplorer")}
            </Link>
          </motion.div>

          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="mb-8"
          >
            {/* Category badge */}
            <div className="flex items-center gap-3 mb-4 flex-wrap">
              <Link
                href={`/explore?category=${enriched.category}`}
                className="flex items-center gap-2 px-3 py-1 rounded-full text-xs font-mono uppercase tracking-wider hover:scale-105 transition-transform"
                style={{
                  backgroundColor: `${categoryColor}15`,
                  color: categoryColor,
                  border: `1px solid ${categoryColor}30`,
                }}
              >
                <div
                  className="w-2 h-2 rounded-full animate-pulse"
                  style={{ backgroundColor: categoryColor }}
                />
                {enriched.category}
              </Link>
              {enriched.connectionCount > 0 && (
                <div className="flex items-center gap-1.5 text-xs text-white/30">
                  <Network size={12} />
                  {enriched.connectionCount}{" "}
                  {t(locale, "term.connections")}
                </div>
              )}
              {hasLinks && (
                <div className="flex items-center gap-1.5 text-xs text-[#14F195]/60">
                  <Globe size={12} />
                  Links externos
                </div>
              )}
            </div>

            {/* Term title */}
            <h1 className="text-4xl sm:text-5xl font-bold text-white leading-tight">
              {localized.term}
            </h1>

            {/* Aliases */}
            {enriched.aliases && enriched.aliases.length > 0 && (
              <div className="flex items-center gap-2 mt-4">
                <Tag size={14} className="text-white/30" />
                <div className="flex flex-wrap gap-2">
                  {enriched.aliases.map((alias) => (
                    <span
                      key={alias}
                      className="px-2 py-1 rounded-lg bg-white/5 text-xs text-white/50 font-mono"
                    >
                      {alias}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </motion.div>

          {/* Definition Card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="glass rounded-2xl p-6 sm:p-8 mb-6"
          >
            <div className="flex items-center gap-2 mb-4">
              <BookOpen size={18} style={{ color: categoryColor }} />
              <h2 className="text-lg font-semibold text-white">
                {t(locale, "term.definition")}
              </h2>
            </div>
            <p className="text-white/70 leading-relaxed text-base">
              {localized.definition}
            </p>
          </motion.div>

          {/* External Links */}
          {hasLinks && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.25 }}
              className="glass rounded-2xl p-6 sm:p-8 mb-6"
              style={{ borderColor: `${categoryColor}15` }}
            >
              <div className="flex items-center gap-2 mb-4">
                <Globe size={18} style={{ color: "#14F195" }} />
                <h2 className="text-lg font-semibold text-white">
                  Links & Recursos
                </h2>
              </div>
              <div className="grid sm:grid-cols-2 gap-2">
                {externalLinks.map((link, i) => {
                  const Icon = getLinkIcon(link.type);
                  const color = getLinkColor(link.type);
                  return (
                    <a
                      key={i}
                      href={link.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-3 px-4 py-3 rounded-xl bg-white/[0.03] border border-white/5 hover:border-white/10 hover:bg-white/[0.06] transition-all group"
                    >
                      <Icon
                        size={16}
                        style={{ color }}
                        className="shrink-0"
                      />
                      <span className="text-sm text-white/60 group-hover:text-white transition-colors truncate">
                        {link.label}
                      </span>
                      <ExternalLink
                        size={12}
                        className="ml-auto text-white/15 group-hover:text-white/40 shrink-0"
                      />
                    </a>
                  );
                })}
              </div>
            </motion.div>
          )}

          {/* Why it matters */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="glass rounded-2xl p-6 sm:p-8 mb-6"
            style={{ borderColor: `${categoryColor}15` }}
          >
            <div className="flex items-center gap-2 mb-4">
              <Sparkles size={18} style={{ color: categoryColor }} />
              <h2 className="text-lg font-semibold text-white">
                {t(locale, "term.whyMatters")}
              </h2>
            </div>
            <p className="text-white/50 leading-relaxed text-sm">
              Entender{" "}
              <strong className="text-white/70">{localized.term}</strong> é
              fundamental para navegar o ecossistema Solana.{" "}
              {enriched.relatedTerms.length > 0 && (
                <>
                  Este conceito se conecta diretamente a{" "}
                  {enriched.relatedTerms
                    .slice(0, 3)
                    .map((r) => (
                      <Link
                        key={r.id}
                        href={`/term/${r.id}`}
                        className="text-[#14F195] hover:underline"
                      >
                        {getLocalizedTerm(r, locale).term}
                      </Link>
                    ))
                    .reduce(
                      (prev, curr, i) =>
                        i === 0
                          ? [curr]
                          : [
                              ...prev,
                              <span key={`sep-${i}`}>, </span>,
                              curr,
                            ],
                      [] as React.ReactNode[]
                    )}
                  {enriched.relatedTerms.length > 3 &&
                    ` e mais ${enriched.relatedTerms.length - 3} conceitos`}
                  .
                </>
              )}
            </p>
          </motion.div>

          {/* Related Terms */}
          {enriched.relatedTerms.length > 0 && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
            >
              <h2 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
                <Network size={18} className="text-[#9945FF]" />
                {t(locale, "term.relatedTerms")}
              </h2>
              <div className="grid sm:grid-cols-2 gap-3">
                {enriched.relatedTerms.map((related, i) => {
                  const relLocalized = getLocalizedTerm(related, locale);
                  const relColor =
                    CATEGORY_COLORS[related.category as Category];
                  const relHasLinks = hasExternalLinks(related.id);
                  return (
                    <motion.div
                      key={related.id}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.4 + i * 0.05 }}
                    >
                      <Link
                        href={`/term/${related.id}`}
                        className="glass rounded-xl p-4 block group hover:scale-[1.02] transition-all"
                      >
                        <div className="flex items-center gap-2 mb-2">
                          <div
                            className="w-2 h-2 rounded-full"
                            style={{ backgroundColor: relColor }}
                          />
                          <span
                            className="text-[10px] font-mono uppercase tracking-wider"
                            style={{ color: relColor }}
                          >
                            {related.category}
                          </span>
                          {relHasLinks && (
                            <Globe
                              size={10}
                              className="text-[#14F195]/40"
                            />
                          )}
                          <ExternalLink
                            size={10}
                            className="ml-auto text-white/20 group-hover:text-white/50"
                          />
                        </div>
                        <h3 className="text-sm font-semibold text-white group-hover:text-[#14F195] transition-colors">
                          {relLocalized.term}
                        </h3>
                        <p className="text-xs text-white/35 mt-1 line-clamp-2">
                          {relLocalized.definition}
                        </p>
                      </Link>
                    </motion.div>
                  );
                })}
              </div>
            </motion.div>
          )}

          {/* Explore more in same category */}
          {siblings.length > 0 && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              className="mt-10"
            >
              <h2 className="text-sm font-semibold text-white/40 mb-4 flex items-center gap-2 uppercase tracking-wider">
                Mais em{" "}
                <span style={{ color: categoryColor }}>
                  {enriched.category}
                </span>
              </h2>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                {siblings.map((sib) => {
                  const sibLocalized = getLocalizedTerm(sib, locale);
                  return (
                    <Link
                      key={sib.id}
                      href={`/term/${sib.id}`}
                      className="px-3 py-2 rounded-lg bg-white/[0.03] border border-white/5 text-xs text-white/50 hover:text-white hover:bg-white/[0.06] transition-all truncate"
                    >
                      {sibLocalized.term}
                    </Link>
                  );
                })}
              </div>
            </motion.div>
          )}

          {/* View in Universe CTA */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.55 }}
            className="mt-10 text-center"
          >
            <Link
              href={`/universe?focus=${slug}`}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl glass text-white/60 text-sm font-medium hover:text-white hover:border-[#9945FF]/30 transition-all"
            >
              <Sparkles size={16} />
              {t(locale, "term.viewInUniverse")}
            </Link>
          </motion.div>
        </div>
      </div>

      <Footer />
    </main>
  );
}
