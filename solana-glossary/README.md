# 🌌 Solana Glossary — Interactive 3D Knowledge Explorer

> **Deep Dive Writeup** — Superteam Brazil Bounty Submission

<p align="center">
  <img src="https://img.shields.io/badge/Solana-1001%20terms-9945FF?style=for-the-badge&logo=solana&logoColor=white" />
  <img src="https://img.shields.io/badge/Categories-14-14F195?style=for-the-badge" />
  <img src="https://img.shields.io/badge/Connections-2671-00D1FF?style=for-the-badge" />
  <img src="https://img.shields.io/badge/Languages-3%20(PT%20EN%20ES)-F59E0B?style=for-the-badge" />
  <img src="https://img.shields.io/badge/SDK-@stbr/solana--glossary-EC4899?style=for-the-badge" />
</p>

---

## 📋 Table of Contents

- [The Problem](#the-problem)
- [Our Solution](#our-solution)
- [Live Features](#live-features)
  - [3D Knowledge Universe](#-3d-knowledge-universe)
  - [Smart Explorer](#-smart-explorer)
  - [Rich Term Detail Pages](#-rich-term-detail-pages)
  - [CLI Developer Guide](#-cli-developer-guide)
  - [MCP Server for AI Agents](#-mcp-server-for-ai-agents)
- [Architecture Deep Dive](#architecture-deep-dive)
- [SDK Integration](#sdk-integration)
- [i18n System](#i18n-system)
- [Ecosystem Cross-References](#ecosystem-cross-references)
- [Automated Testing & Reproducibility](#automated-testing--reproducibility)
- [Getting Started](#getting-started)
- [Technical Stack](#technical-stack)

---

## The Problem

The Solana ecosystem has exploded to thousands of concepts, protocols, and technical primitives. A new developer encounters terms like "PDA", "Tower BFT", "Sealevel", "CLMM", "ZK Compression" — and there's no single place that:

1. **Defines** every term with depth and technical accuracy
2. **Connects** them visually to show how concepts relate to each other
3. **Localizes** content for the Brazilian Portuguese developer community
4. **Integrates** with developer workflows (CLI, AI assistants, code tooling)

The existing `@stbr/solana-glossary` SDK solves the data problem — 1001 terms across 14 categories. But data alone isn't enough. We needed to make it **explorable, visual, and immediately useful**.

---

## Our Solution

We built an **Interactive 3D Knowledge Explorer** that transforms the raw glossary data into a multi-interface experience:

| Interface | Audience | What it does |
|-----------|----------|-------------|
| **3D Universe** | Everyone | Force-directed 3D graph showing all terms as interconnected nodes |
| **Smart Explorer** | Developers | Fuzzy search + category filtering + connection-based sorting |
| **Term Detail** | Learners | Full definitions + external protocol links + related concepts |
| **CLI Guide** | CLI devs | Step-by-step tutorial for using the SDK from terminal |
| **MCP Server** | AI agents | 6 tools that expose glossary data to Claude, GPT, etc. |

Every interface pulls from the same SDK data source. Every definition is available in **3 languages** (Portuguese, English, Spanish). Every term cross-links to related concepts.

---

## Live Features

### 🌌 3D Knowledge Universe

**Route:** `/universe`

A force-directed 3D graph built with React Three Fiber that renders 150-400 terms as color-coded spheres floating in space.

**How it works:**
- Each term becomes a **3D node**, sized by its connection count
- Nodes are **color-coded by category** (14 distinct colors)
- **Lines connect** related terms, revealing the hidden structure of the ecosystem
- **Click any node** → navigate directly to that term's detail page
- **Hover** → see the term name with a glow effect
- The camera **auto-orbits** with manual orbit controls

**Why it matters:** This is the "wow factor" — you literally see how "Proof of History" connects to "Slot" connects to "Leader Schedule" connects to "Validator". The knowledge graph is alive.

**Technical implementation:**
```
src/lib/graph.ts        → Computes 3D positions using force simulation
app/universe/page.tsx   → R3F scene with nodes, edges, labels, camera
```

---

### 🔍 Smart Explorer

**Route:** `/explore`

A full-featured search and browse interface for all 1001 terms.

**Features:**
- **Fuzzy search** powered by Fuse.js with weighted scoring (term name: 40%, definition: 25%, ID: 20%, aliases: 15%)
- **Category filtering** — click any of the 14 color-coded category badges to filter
- **Smart sorting** — toggle between alphabetical (A-Z) and "Most connected" (terms with most cross-references first)
- **Term cards** show: category badge, connection count, definition preview (3 lines), and alias tags
- **Real-time locale switching** — all definitions change language instantly

**Why it matters:** With 1001 terms, raw lists are useless. The weighted fuzzy search means typing "poh" finds "Proof of History", typing "agrega" finds "DEX Aggregator" and "Jupiter". Combined with category filtering, you can drill into any topic in seconds.

**Technical implementation:**
```
src/lib/search.ts       → Fuse.js instance with 4 weighted keys
app/explore/page.tsx    → Search, filter, sort UI with locale-aware rendering
```

---

### 📖 Rich Term Detail Pages

**Route:** `/term/[slug]` (1001 dynamic pages)

Every term gets a dedicated page with:

| Section | Description |
|---------|-------------|
| **Definição** | Full definition in the user's selected language |
| **Links & Recursos** | External links to official sites, docs, GitHub, Twitter for 50+ protocols |
| **Por que importa** | Auto-generated contextual paragraph explaining why this term matters and how it connects to the ecosystem |
| **Conceitos Relacionados** | Clickable cards for every related term, showing their definitions as previews |
| **Mais em [category]** | Horizontal scroll of sibling terms in the same category |
| **Ver no Universo** | Deep link to the 3D graph focused on this specific term |

**External Protocol Links Database:**

We mapped **50+ Solana ecosystem protocols** to their official online resources:

| Category | Protocols |
|----------|-----------|
| **DEXes** | Jupiter, Raydium, Orca, OpenBook, Phoenix, Meteora |
| **Oracles** | Pyth Network, Switchboard |
| **Liquid Staking** | Marinade, Jito |
| **Perpetuals** | Drift, Zeta Markets |
| **Lending** | Solend, marginfi, Kamino |
| **NFTs** | Metaplex, Magic Eden, Tensor |
| **Infrastructure** | Anchor, Helius, Solana Playground |
| **ZK** | Light Protocol, ZK Compression |
| **Cross-chain** | Wormhole |
| **DAO** | Squads, Realms |
| **Wallets** | Phantom, Backpack |

Each protocol maps to `{ url, label, type }` where type is `official | docs | github | twitter | superteam`.

**Technical implementation:**
```
src/lib/external-links.ts  → Protocol links database (ExternalLink[])
app/term/[slug]/page.tsx    → Dynamic term page with all sections
```

---

### 🖥️ CLI Developer Guide

**Route:** `/cli`

A **6-step interactive tutorial** that teaches developers how to use the `@stbr/solana-glossary` SDK from their terminal:

| Step | Topic | What you learn |
|------|-------|---------------|
| 1 | **Installation** | `npm install @stbr/solana-glossary` |
| 2 | **Explore** | `allTerms`, category counting, top connected terms |
| 3 | **Search** | `getTerm('pda')`, `searchTerms('proof of history')` |
| 4 | **i18n** | Loading `pt.json` / `es.json`, locale-aware output |
| 5 | **Solana CLI Integration** | Building a `glossary-cli.mjs` terminal tool with lookup/search/category/stats commands |
| 6 | **RAG Pipeline** | Building a `buildGlossaryContext()` function for feeding glossary context into LLMs |

Every code block has a **copy button**. Expected output is shown inline. The guide ends with a **reproducibility section** showing how to test everything from a clean install.

**Why it matters:** The bounty requires demonstrating SDK usage through developer tooling. This guide shows the complete flow — from `npm install` to a functional CLI tool to AI agent integration — all reproducible.

---

### 🤖 MCP Server for AI Agents

**File:** `mcp/server.ts`

A **Model Context Protocol server** that exposes the entire glossary as structured tools for AI assistants:

| Tool | Action | Input | Output |
|------|--------|-------|--------|
| `glossary_lookup` | Look up a term by ID | `{ term_id: "pda" }` | Full definition, category, aliases, related, external links |
| `glossary_search` | Fuzzy text search | `{ query: "defi", limit: 10 }` | Ranked search results with definitions |
| `glossary_category` | List category terms | `{ category: "defi" }` | All 135 DeFi terms |
| `glossary_stats` | Glossary statistics | `{}` | 1001 terms, 14 categories, 2671 connections, top terms |
| `glossary_related` | Get related concepts | `{ term_id: "amm" }` | All terms related to AMMs |
| `glossary_external_links` | Get protocol links | `{ term_id: "jupiter" }` | Official site, docs, GitHub, Twitter |

**How to use with Claude Desktop:**

```json
{
  "mcpServers": {
    "solana-glossary": {
      "command": "npx",
      "args": ["tsx", "/path/to/mcp/server.ts"]
    }
  }
}
```

Once connected, Claude can answer questions like *"What is a PDA on Solana?"* or *"List all DeFi protocols"* by calling the glossary tools directly, with up-to-date, structured data.

**Why it matters:** MCP is the future of AI tool integration. By exposing the glossary as MCP tools, any AI agent can access Solana knowledge in a structured, reliable way — no hallucination, just data from the SDK.

---

## Architecture Deep Dive

```
kaxis-club/
├── app/                          # Next.js 16 App Router
│   ├── page.tsx                  # Landing (hero + stats + categories + featured terms)
│   ├── explore/page.tsx          # Smart Explorer (search + filter + sort)
│   ├── term/[slug]/page.tsx      # Term Detail (1001 dynamic pages)
│   ├── universe/page.tsx         # 3D Knowledge Graph (React Three Fiber)
│   ├── cli/page.tsx              # CLI Guide (6-step tutorial)
│   ├── layout.tsx                # Root layout (i18n, SEO, fonts)
│   └── globals.css               # Design system (dark cosmos theme)
│
├── src/
│   ├── lib/
│   │   ├── glossary.ts           # SDK adapter (1001 terms, getTerm, i18n)
│   │   ├── search.ts             # Fuse.js fuzzy search (4 weighted keys)
│   │   ├── graph.ts              # 3D graph computation (force simulation)
│   │   └── external-links.ts     # Protocol links database (50+ protocols)
│   │
│   ├── data/
│   │   ├── terms/                # 14 JSON files (one per category)
│   │   │   ├── core-protocol.json    (86 terms)
│   │   │   ├── defi.json             (135 terms)
│   │   │   ├── solana-ecosystem.json (138 terms)
│   │   │   └── ... (11 more)
│   │   └── i18n/
│   │       ├── pt.json           # 1001 Portuguese definitions
│   │       └── es.json           # 1001 Spanish definitions
│   │
│   ├── store/index.ts            # Zustand global state (locale, search, filters)
│   ├── i18n/                     # UI text localization (pt-BR, en)
│   │   ├── index.ts
│   │   └── messages/
│   │       ├── pt-BR.json
│   │       └── en.json
│   ├── types/index.ts            # TypeScript types (GlossaryTerm, Category, etc.)
│   └── components/layout/
│       ├── Navbar.tsx            # Navigation (explore, universe, CLI, search, locale)
│       ├── Footer.tsx            # Footer (credits, SDK link)
│       └── SearchOverlay.tsx     # ⌘K search overlay
│
├── mcp/
│   └── server.ts                 # MCP Server (6 AI tools, stdio transport)
│
└── scripts/
    ├── test-cli-flow.mjs         # Automated test (8 tests, reproducible)
    ├── audit-terms.js            # Term reference integrity checker
    └── google-translate-pt.js    # Translation generator (reusable)
```

### Data Flow

```
@stbr/solana-glossary SDK
        │
        ▼
  src/data/terms/*.json        (1001 terms, 14 categories)
  src/data/i18n/{pt,es}.json   (2002 translated definitions)
        │
        ▼
  src/lib/glossary.ts          (adapter: imports, maps, enriches, localizes)
  src/lib/search.ts            (Fuse.js index built on allTerms)
  src/lib/graph.ts             (3D positions computed from connections)
  src/lib/external-links.ts    (50+ protocol → links mapping)
        │
        ▼
  app/*/page.tsx               (5 pages, all reading from the same source)
  mcp/server.ts                (6 tools, same data)
```

**Key design decision:** We import the SDK's raw JSON data files directly (not the compiled dist) to avoid build-time issues with Next.js 16's Turbopack. All 14 category JSONs are statically imported and merged into a single `allTerms` array at build time, making the entire glossary available with zero runtime cost.

---

## SDK Integration

The `@stbr/solana-glossary` SDK is the foundational data source. Here's exactly how we use it:

### Functions Used

| SDK Function | Where we use it | Purpose |
|-------------|----------------|---------|
| `allTerms` | Every page | Complete array of 1001 terms |
| `getTerm(id)` | Term detail, MCP | Look up single term by ID or alias |
| `searchTerms(query)` | Explorer, MCP, CLI | Fuzzy search with ranked results |
| `getTermsByCategory(cat)` | Explorer, MCP | Filter by category |
| i18n data (`pt.json`, `es.json`) | All pages | Localized definitions |

### Data Types

```typescript
interface GlossaryTerm {
  id: string;            // "proof-of-history"
  term: string;          // "Proof of History (PoH)"
  definition: string;    // Full technical definition
  category: Category;    // "core-protocol"
  related?: string[];    // ["slot", "leader-schedule", "vdf"]
  aliases?: string[];    // ["PoH"]
}
```

### Localization Strategy

The i18n adapter in `src/lib/glossary.ts` follows this rule:

- **Term names** → Always English (technical accuracy)
- **Definitions** → Translated to Portuguese/Spanish when locale is set
- **UI labels** → Separate i18n files (`messages/pt-BR.json`)

```typescript
export function getLocalizedTerm(term: GlossaryTerm, locale: string): GlossaryTerm {
  if (locale === "en") return term;
  const t = translations[term.id];
  return {
    ...term,
    // Keep original English term name — only localize the definition
    definition: t.definition || term.definition,
  };
}
```

---

## i18n System

### Translation Coverage

| Language | Term Names | Definitions | UI Labels |
|----------|-----------|-------------|-----------|
| 🇺🇸 English | ✅ 1001 (original) | ✅ 1001 (original) | ✅ Full |
| 🇧🇷 Portuguese | ✅ 1001 (keep EN) | ✅ 1001 (translated PT) | ✅ Full |
| 🇪🇸 Spanish | ✅ 1001 (keep EN) | ✅ 1001 (translated ES) | ⬜ Partial |

### How Locale Switching Works

1. User clicks the globe icon in the navbar → selects PT, EN, or ES
2. Zustand store updates `locale` state: `useGlossaryStore.setState({ locale: "pt" })`
3. Every page reads `locale` from the store
4. `getLocalizedTerm()` is called for every term being rendered
5. UI labels use `t(locale, "key")` to get the correct string

The switch is instant — no page reload, no API call. Everything is client-side.

---

## Ecosystem Cross-References

### The Superteam Connection

Every protocol term in the glossary links back to its real-world implementation. When you view "Jupiter" in the glossary, you see:

- **Official site**: [jup.ag](https://jup.ag)
- **Documentation**: [docs.jup.ag](https://docs.jup.ag)
- **GitHub**: [github.com/jup-ag](https://github.com/jup-ag)
- **Twitter**: [@JupiterExchange](https://twitter.com/JupiterExchange)

This enrichment was done by cross-referencing the Solana ecosystem with Superteam's project database, ensuring every link points to a verified, active resource.

### Cross-Reference Integrity

Every `related` field in every term was audited:

```
2671 cross-references checked → 0 broken links
All 2671 references point to existing terms in the glossary
```

This means clicking "See related: Slot" from "Proof of History" will always navigate to a real, populated term page — never a 404.

---

## Automated Testing & Reproducibility

### Test Suite

The automated test script (`scripts/test-cli-flow.mjs`) verifies:

| Test | What it checks | Result |
|------|---------------|--------|
| 1. Load all terms | `allTerms.length === 1001` | ✅ |
| 2. getTerm | `getTerm("pda")` returns PDA | ✅ |
| 3. searchTerms | `searchTerms("proof of history")` returns results | ✅ |
| 4. Categories | 14 categories with correct counts | ✅ |
| 5. Related refs | 0 broken references across 2671 links | ✅ |
| 6. i18n | pt.json and es.json each have 1001 entries | ✅ |
| 7. Deterministic | Same input → same output every time | ✅ |
| 8. Protocol terms | Jupiter, Raydium, Orca, Drift, Pyth all found | ✅ |

**Run:**
```bash
node scripts/test-cli-flow.mjs
```

### Reproducibility

The entire project can be cloned and run in under 2 minutes:

```bash
git clone <repo-url>
cd kaxis-club
npm install
npm run dev
```

All data is static — no external API calls, no database, no environment variables required. The glossary works offline.

---

## Getting Started

### Prerequisites

- Node.js 18+
- npm or pnpm

### Installation

```bash
# Clone
git clone <repo-url>
cd kaxis-club

# Install dependencies
npm install

# Start dev server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

### Test the CLI flow

```bash
# Run all 8 tests
node scripts/test-cli-flow.mjs

# Audit term references
node scripts/audit-terms.js
```

### Run the MCP Server

```bash
npx tsx mcp/server.ts
```

---

## Technical Stack

| Technology | Purpose | Why |
|-----------|---------|-----|
| **Next.js 16** | Framework | App Router, Turbopack, bleeding-edge performance |
| **React 19** | UI | Latest stable with concurrent features |
| **React Three Fiber** | 3D Visualization | Declarative Three.js for the knowledge graph |
| **Fuse.js** | Search | Best-in-class fuzzy search with weighted scoring |
| **Zustand** | State | Minimal global state for locale, search, filters |
| **Framer Motion** | Animations | Page transitions, stagger effects, micro-interactions |
| **Tailwind CSS 4** | Styling | Dark cosmos theme with glassmorphism |
| **@stbr/solana-glossary** | Data | The SDK powering all 1001 terms |
| **Lucide React** | Icons | Consistent icon set across UI |

---

## Contributions

This project represents **3 distinct contributions** to the Solana Glossary ecosystem:

### PR #1: Interactive Web Frontend
Full 3D knowledge explorer with search, categories, and term detail pages — making the raw glossary data visually explorable and navigable.

### PR #2: Developer Tooling
CLI guide (`/cli`) + MCP Server (`mcp/server.ts`) — two new integration channels that didn't exist before, enabling terminal-based and AI-agent-based glossary access.

### PR #3: Data Enhancement
Portuguese and Spanish translations for all 1001 definitions + external protocol links database covering 50+ Solana ecosystem projects — enriching the raw data with localization and real-world context.

---

<p align="center">
  <strong>Built with 💜 for the Solana ecosystem</strong><br/>
  Powered by <a href="https://github.com/solanabr/solana-glossary">@stbr/solana-glossary</a> · Built for <a href="https://superteam.fun">Superteam Brazil</a>
</p>
