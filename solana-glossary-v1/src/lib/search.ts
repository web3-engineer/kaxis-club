import Fuse from "fuse.js";
import type { GlossaryTerm } from "@/src/types";
import { allTerms } from "@/src/lib/glossary";

const fuse = new Fuse(allTerms, {
  keys: [
    { name: "term", weight: 0.4 },
    { name: "definition", weight: 0.25 },
    { name: "id", weight: 0.2 },
    { name: "aliases", weight: 0.15 },
  ],
  threshold: 0.35,
  includeScore: true,
  minMatchCharLength: 2,
});

export function searchGlossary(query: string): GlossaryTerm[] {
  if (!query.trim()) return [];
  const results = fuse.search(query, { limit: 50 });
  return results.map((r) => r.item);
}

export function getTopTerms(count: number = 20): GlossaryTerm[] {
  // Terms with most connections = most important
  return [...allTerms]
    .sort((a, b) => (b.related?.length ?? 0) - (a.related?.length ?? 0))
    .slice(0, count);
}
