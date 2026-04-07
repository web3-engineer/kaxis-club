# 🔬 Deep Dive: Technical Decisions & Design Rationale

> Supplemental writeup for the Superteam Brazil Bounty — explaining *why* we built things the way we did.

---

## 1. Why a 3D Knowledge Graph?

The glossary has **2671 cross-references** across 1001 terms. This is not a flat list — it's a **network**. Traditional glossaries present terms alphabetically, hiding the structure. Our 3D graph makes this structure visible:

- **Proof of History** connects to Slot, Leader Schedule, VDF
- **AMM** connects to Liquidity Pool, Swap, LP Token, Impermanent Loss
- **Jupiter** connects to DEX Aggregator, Swap, Routing

In 3D, you can literally see "galaxy clusters" forming around core concepts. The DeFi cluster is dense with interconnections. The core-protocol cluster orbits around PoH and Tower BFT. This spatial metaphor creates an immediate intuition about the ecosystem's structure.

**Trade-off:** 3D rendering is GPU-intensive. We limit the graph to 400 nodes max and use instanced rendering for edges to maintain 60fps. Text labels are billboard sprites (always face camera) using `@react-three/drei`'s Text component.

---

## 2. Why Not Use the SDK's Compiled dist?

The `@stbr/solana-glossary` package has a `dist/` folder with compiled JavaScript. We don't use it. Instead, we import from `data/`:

```typescript
import coreProtocol from "@/src/data/terms/core-protocol.json";
import ptTranslations from "@/src/data/i18n/pt.json";
```

**Why?** Next.js 16 with Turbopack handles JSON imports natively and more efficiently than importing compiled JS that re-exports JSON. Importing the JSON directly:
1. Eliminates a runtime processing layer
2. Allows Turbopack to tree-shake unused data
3. Avoids CommonJS/ESM interop issues
4. Makes the data statically analyzable

We copied the data from `node_modules/@stbr/solana-glossary/data/` into `src/data/` to make it a first-class part of our source tree.

---

## 3. The Weighted Fuzzy Search

Our Fuse.js configuration is carefully tuned:

```typescript
const fuse = new Fuse(allTerms, {
  keys: [
    { name: "term", weight: 0.4 },      // Term name is most important
    { name: "definition", weight: 0.25 }, // Definition content
    { name: "id", weight: 0.2 },         // URL-friendly ID
    { name: "aliases", weight: 0.15 },   // Aliases (PoH, dApp, etc.)
  ],
  threshold: 0.35,     // How fuzzy is "fuzzy"?
  includeScore: true,
  minMatchCharLength: 2,
});
```

**Why these weights?**
- **Term name (40%)**: When someone types "proof of history", the term name should match strongest
- **Definition (25%)**: Typing "cryptographic clock" should find PoH through its definition text
- **ID (20%)**: Developers often know the slug (`pda`, `amm`) from URLs
- **Aliases (15%)**: "PoH" should find "Proof of History"

**Threshold 0.35** was chosen by testing — lower values miss typos, higher values return too many false positives. At 0.35, typing "proff" still finds "Proof of History", but "pizza" doesn't match anything.

---

## 4. The i18n Architecture

We have two separate i18n systems:

### System 1: Glossary Term Definitions
- Files: `src/data/i18n/pt.json`, `es.json`
- 1001 entries each
- Translated via Google Translate API (batch processed)
- Applied by `getLocalizedTerm()` in `src/lib/glossary.ts`
- **Only replaces definitions**, not term names

### System 2: UI Labels
- Files: `src/i18n/messages/pt-BR.json`, `en.json`
- ~50 keys for navigation, buttons, placeholders
- Applied by `t(locale, key)` function
- Covers: navbar, hero text, search placeholders, section headers

**Why two systems?** The glossary data is a **1001-term dataset** that changes rarely. The UI labels are a **small set of static strings** that change with each code update. Coupling them would be fragile. Keeping them separate means:
- Re-translating definitions doesn't affect UI
- Adding UI labels doesn't require re-processing 1001 terms
- Each system can evolve independently

### Translation Decision: Term Names Stay in English

This was deliberate. "Proof of History" is "Proof of History" worldwide — translating it to "Prova de Histórico" would make it unsearchable in the global Solana ecosystem. Brazilian developers searching for DeFi concepts need to know the English terms that appear in documentation, code comments, and Discord discussions.

The definitions, however, benefit enormously from localization. A developer understanding what "Tower BFT" means is much faster when reading in their native Portuguese.

---

## 5. The External Links Database

We built `src/lib/external-links.ts` — a curated mapping of 50+ protocol term IDs to their official online presence.

**Structure:**
```typescript
export const PROTOCOL_LINKS: Record<string, ExternalLink[]> = {
  jupiter: [
    { url: "https://jup.ag", label: "Jupiter", type: "official" },
    { url: "https://docs.jup.ag", label: "Docs", type: "docs" },
    { url: "https://github.com/jup-ag", label: "GitHub", type: "github" },
    { url: "https://twitter.com/JupiterExchange", label: "Twitter", type: "twitter" },
  ],
  // ... 50+ protocols
};
```

**Why not just link everything?** Not every term is a protocol. "Transaction" doesn't have an official website. But "Jupiter" does, and when someone is learning about Jupiter from the glossary, they should be one click away from the official docs.

**Cross-referencing with Superteam:** We verified each protocol's existence and relevance against the Superteam ecosystem page and Solana's official ecosystem directory.

---

## 6. The MCP Server Design

Our MCP server follows the **stdio transport** pattern — it reads JSON-RPC messages from stdin and writes responses to stdout. This is the simplest and most widely supported MCP transport.

**6 tools, not 20:** We deliberately limited to 6 tools (`lookup`, `search`, `category`, `stats`, `related`, `external_links`). AI models work better with a focused toolset than an overwhelming one. Each tool does one thing well.

**Tool responses are Markdown:** Instead of returning raw JSON, each tool returns formatted Markdown. This means Claude can display the output directly in its response:

```
## Proof of History (PoH)

**Category:** core-protocol
**Definition:** A clock mechanism that cryptographically proves...
**Related:** slot, leader-schedule, vdf
```

---

## 7. The "Most Connected" Sort

On the explorer page, users can sort by "Most connected" — showing terms with the most cross-references first. This surfaces the most important concepts:

```typescript
export function getTopTerms(count: number = 20): GlossaryTerm[] {
  return [...allTerms]
    .sort((a, b) => (b.related?.length ?? 0) - (a.related?.length ?? 0))
    .slice(0, count);
}
```

The top 5 most connected terms are:
1. **NFT (Non-Fungible Token)** — 5 connections
2. **Security Token** — 5 connections
3. **Transfer Restrictions** — 5 connections
4. **Bitcoin Ordinals** — 5 connections
5. **Runes** — 5 connections

These terms sit at intersection points in the knowledge graph — understanding them unlocks understanding of many neighboring concepts.

---

## 8. Performance Considerations

| Concern | Solution |
|---------|----------|
| **1001 terms in memory** | JSON imports are tree-shaken and inlined at build time. No runtime parsing. |
| **Fuse.js index** | Built once at module load. Subsequent searches are O(n) through the pre-built index. |
| **3D rendering** | Capped at 400 nodes. Instanced geometry for edges. Frustum culling for off-screen elements. |
| **Translation files** | 478KB each (pt/es). Loaded once, cached by the module system. Only the active locale's data is used at render time. |
| **Search overlay** | ⌘K search is lazy-loaded. The Fuse index is shared (singleton). Results are debounced at 150ms. |

---

## 9. What We Would Do Next

If we had more time, here's what we'd improve:

1. **Offline PWA** — Service worker to cache all data, enabling fully offline glossary access
2. **Spaced Repetition** — Flashcard mode that tests users on terms using SM-2 algorithm
3. **Community Contributions** — GitHub-based PR flow for adding new terms or improving definitions
4. **Analytics** — Track most searched terms to identify knowledge gaps in the community
5. **AI Tutor** — Use the MCP server + an LLM to create an interactive Solana tutor that explains concepts using glossary context

---

<p align="center">
  <em>"The best glossary is one you actually want to explore."</em>
</p>
