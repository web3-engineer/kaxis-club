import type { GlossaryTerm, GraphNode, GraphEdge, Category } from "@/src/types";
import { CATEGORY_COLORS } from "@/src/lib/glossary";

// Simple force-directed positions computed deterministically
// We use a radial layout grouped by category for initial positions
export function computeGraphData(
  terms: GlossaryTerm[],
  maxTerms: number = 200
): { nodes: GraphNode[]; edges: GraphEdge[] } {
  // Select top terms by connection count
  const sorted = [...terms]
    .sort((a, b) => (b.related?.length ?? 0) - (a.related?.length ?? 0))
    .slice(0, maxTerms);

  const termSet = new Set(sorted.map((t) => t.id));

  // Group by category for radial layout
  const categories = [...new Set(sorted.map((t) => t.category))];
  const categoryGroups = new Map<Category, GlossaryTerm[]>();
  for (const term of sorted) {
    const group = categoryGroups.get(term.category) ?? [];
    group.push(term);
    categoryGroups.set(term.category, group);
  }

  const nodes: GraphNode[] = [];
  let categoryIndex = 0;

  for (const [category, groupTerms] of categoryGroups) {
    const categoryAngle =
      (categoryIndex / categories.length) * Math.PI * 2;
    const categoryRadius = 15;

    // Place category center
    const cx = Math.cos(categoryAngle) * categoryRadius;
    const cz = Math.sin(categoryAngle) * categoryRadius;

    for (let i = 0; i < groupTerms.length; i++) {
      const t = groupTerms[i];
      const connections = t.related?.length ?? 0;

      // Spiral within category cluster
      const angle = (i / groupTerms.length) * Math.PI * 2;
      const radius = 2 + Math.sqrt(i) * 1.2;
      const jitterY = (Math.random() - 0.5) * 6;

      nodes.push({
        id: t.id,
        term: t.term,
        category: t.category,
        x: cx + Math.cos(angle) * radius,
        y: jitterY,
        z: cz + Math.sin(angle) * radius,
        connections,
        size: 0.15 + Math.min(connections * 0.08, 0.6),
      });
    }
    categoryIndex++;
  }

  // Build edges only between terms that are both in the visible set
  const edges: GraphEdge[] = [];
  const edgeSet = new Set<string>();
  for (const term of sorted) {
    for (const relatedId of term.related ?? []) {
      if (!termSet.has(relatedId)) continue;
      const key = [term.id, relatedId].sort().join("--");
      if (edgeSet.has(key)) continue;
      edgeSet.add(key);
      edges.push({ source: term.id, target: relatedId });
    }
  }

  return { nodes, edges };
}

export function getCategoryColor(category: Category): string {
  return CATEGORY_COLORS[category] || "#888888";
}
