import type { GlossaryTerm, Category, EnrichedTerm, CategoryInfo } from "@/src/types";

// Import all term data files
import coreProtocol from "@/src/data/terms/core-protocol.json";
import programmingModel from "@/src/data/terms/programming-model.json";
import tokenEcosystem from "@/src/data/terms/token-ecosystem.json";
import defi from "@/src/data/terms/defi.json";
import zkCompression from "@/src/data/terms/zk-compression.json";
import infrastructure from "@/src/data/terms/infrastructure.json";
import security from "@/src/data/terms/security.json";
import devTools from "@/src/data/terms/dev-tools.json";
import network from "@/src/data/terms/network.json";
import blockchainGeneral from "@/src/data/terms/blockchain-general.json";
import web3 from "@/src/data/terms/web3.json";
import programmingFundamentals from "@/src/data/terms/programming-fundamentals.json";
import aiMl from "@/src/data/terms/ai-ml.json";
import solanaEcosystem from "@/src/data/terms/solana-ecosystem.json";

// Import i18n data
import ptTranslations from "@/src/data/i18n/pt.json";
import esTranslations from "@/src/data/i18n/es.json";

// ─── All Terms ───────────────────────────────────────────────
export const allTerms: GlossaryTerm[] = [
  ...(coreProtocol as GlossaryTerm[]),
  ...(programmingModel as GlossaryTerm[]),
  ...(tokenEcosystem as GlossaryTerm[]),
  ...(defi as GlossaryTerm[]),
  ...(zkCompression as GlossaryTerm[]),
  ...(infrastructure as GlossaryTerm[]),
  ...(security as GlossaryTerm[]),
  ...(devTools as GlossaryTerm[]),
  ...(network as GlossaryTerm[]),
  ...(blockchainGeneral as GlossaryTerm[]),
  ...(web3 as GlossaryTerm[]),
  ...(programmingFundamentals as GlossaryTerm[]),
  ...(aiMl as GlossaryTerm[]),
  ...(solanaEcosystem as GlossaryTerm[]),
];

// ─── Lookup Maps ─────────────────────────────────────────────
const termMap = new Map<string, GlossaryTerm>(allTerms.map((t) => [t.id, t]));

const aliasMap = new Map<string, string>();
for (const t of allTerms) {
  for (const alias of t.aliases ?? []) {
    aliasMap.set(alias.toLowerCase(), t.id);
  }
}

// ─── Public API ──────────────────────────────────────────────
export function getTerm(idOrAlias: string): GlossaryTerm | undefined {
  const lower = idOrAlias.toLowerCase();
  return termMap.get(idOrAlias) ?? termMap.get(aliasMap.get(lower) ?? "");
}

export function getTermsByCategory(category: Category): GlossaryTerm[] {
  return allTerms.filter((t) => t.category === category);
}

export function getEnrichedTerm(id: string): EnrichedTerm | undefined {
  const term = termMap.get(id);
  if (!term) return undefined;

  const relatedTerms = (term.related ?? [])
    .map((rid) => termMap.get(rid))
    .filter(Boolean) as GlossaryTerm[];

  return {
    ...term,
    slug: term.id,
    relatedTerms,
    connectionCount: relatedTerms.length,
  };
}

export function getAllSlugs(): string[] {
  return allTerms.map((t) => t.id);
}

// ─── i18n ────────────────────────────────────────────────────
type TranslationMap = Record<string, { term: string; definition: string }>;

const i18nData: Record<string, TranslationMap> = {
  pt: ptTranslations as TranslationMap,
  es: esTranslations as TranslationMap,
};

export function getLocalizedTerm(
  term: GlossaryTerm,
  locale: string
): GlossaryTerm {
  if (locale === "en") return term;
  const translations = i18nData[locale];
  if (!translations) return term;
  const t = translations[term.id];
  if (!t) return term;
  return {
    ...term,
    // Keep original English term name — only localize the definition
    definition: t.definition || term.definition,
  };
}

export function getLocalizedTerms(locale: string): GlossaryTerm[] {
  return allTerms.map((t) => getLocalizedTerm(t, locale));
}

// ─── Categories ──────────────────────────────────────────────
export const CATEGORIES: Category[] = [
  "core-protocol",
  "programming-model",
  "token-ecosystem",
  "defi",
  "zk-compression",
  "infrastructure",
  "security",
  "dev-tools",
  "network",
  "blockchain-general",
  "web3",
  "programming-fundamentals",
  "ai-ml",
  "solana-ecosystem",
];

export const CATEGORY_COLORS: Record<Category, string> = {
  "core-protocol": "#9945FF",
  "programming-model": "#14F195",
  "token-ecosystem": "#00D1FF",
  "defi": "#FF6B6B",
  "zk-compression": "#C084FC",
  "infrastructure": "#F59E0B",
  "security": "#EF4444",
  "dev-tools": "#10B981",
  "network": "#3B82F6",
  "blockchain-general": "#8B5CF6",
  "web3": "#EC4899",
  "programming-fundamentals": "#06B6D4",
  "ai-ml": "#F97316",
  "solana-ecosystem": "#14F195",
};

export const CATEGORY_ICONS: Record<Category, string> = {
  "core-protocol": "cpu",
  "programming-model": "code-2",
  "token-ecosystem": "coins",
  "defi": "trending-up",
  "zk-compression": "shield",
  "infrastructure": "server",
  "security": "lock",
  "dev-tools": "wrench",
  "network": "globe",
  "blockchain-general": "blocks",
  "web3": "link",
  "programming-fundamentals": "terminal",
  "ai-ml": "brain",
  "solana-ecosystem": "sparkles",
};

export function getCategoryInfo(): CategoryInfo[] {
  return CATEGORIES.map((cat) => ({
    id: cat,
    label: cat
      .split("-")
      .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
      .join(" "),
    color: CATEGORY_COLORS[cat],
    count: getTermsByCategory(cat).length,
    icon: CATEGORY_ICONS[cat],
  }));
}
