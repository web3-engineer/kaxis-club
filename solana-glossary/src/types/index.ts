export type Category =
  | "core-protocol"
  | "programming-model"
  | "token-ecosystem"
  | "defi"
  | "zk-compression"
  | "infrastructure"
  | "security"
  | "dev-tools"
  | "network"
  | "blockchain-general"
  | "web3"
  | "programming-fundamentals"
  | "ai-ml"
  | "solana-ecosystem";

export interface GlossaryTerm {
  id: string;
  term: string;
  definition: string;
  category: Category;
  related?: string[];
  aliases?: string[];
}

export interface EnrichedTerm extends GlossaryTerm {
  slug: string;
  relatedTerms: GlossaryTerm[];
  connectionCount: number;
}

export interface CategoryInfo {
  id: Category;
  label: string;
  color: string;
  count: number;
  icon: string;
}

export interface GraphNode {
  id: string;
  term: string;
  category: Category;
  x: number;
  y: number;
  z: number;
  connections: number;
  size: number;
}

export interface GraphEdge {
  source: string;
  target: string;
}

export type Locale = "en" | "pt" | "es";

export type ViewMode = "learn" | "explore" | "build" | "agent";
