/**
 * External links for Solana ecosystem protocols, projects, and tools.
 * Maps glossary term IDs to their official websites and Superteam/ecosystem references.
 */

export interface ExternalLink {
  url: string;
  label: string;
  type: "official" | "docs" | "superteam" | "github" | "twitter";
}

export const PROTOCOL_LINKS: Record<string, ExternalLink[]> = {
  // ─── DEXes & AMMs ──────────────────────────────────────
  raydium: [
    { url: "https://raydium.io", label: "Raydium", type: "official" },
    { url: "https://docs.raydium.io", label: "Docs", type: "docs" },
    { url: "https://github.com/raydium-io", label: "GitHub", type: "github" },
  ],
  orca: [
    { url: "https://www.orca.so", label: "Orca", type: "official" },
    { url: "https://docs.orca.so", label: "Docs", type: "docs" },
    { url: "https://github.com/orca-so", label: "GitHub", type: "github" },
  ],
  whirlpool: [
    { url: "https://www.orca.so/whirlpools", label: "Whirlpools by Orca", type: "official" },
    { url: "https://orca-so.gitbook.io/orca-developer-portal/whirlpools", label: "Docs", type: "docs" },
  ],
  jupiter: [
    { url: "https://jup.ag", label: "Jupiter", type: "official" },
    { url: "https://docs.jup.ag", label: "Docs", type: "docs" },
    { url: "https://github.com/jup-ag", label: "GitHub", type: "github" },
    { url: "https://twitter.com/JupiterExchange", label: "Twitter", type: "twitter" },
  ],
  openbook: [
    { url: "https://www.openbook-solana.com", label: "OpenBook", type: "official" },
    { url: "https://github.com/openbook-dex", label: "GitHub", type: "github" },
  ],
  phoenix: [
    { url: "https://www.phoenix.trade", label: "Phoenix", type: "official" },
    { url: "https://github.com/Ellipsis-Labs/phoenix-v1", label: "GitHub", type: "github" },
  ],
  "dex-aggregator": [
    { url: "https://jup.ag", label: "Jupiter (líder em agregação)", type: "official" },
  ],

  // ─── Oracles ───────────────────────────────────────────
  pyth: [
    { url: "https://pyth.network", label: "Pyth Network", type: "official" },
    { url: "https://docs.pyth.network", label: "Docs", type: "docs" },
    { url: "https://github.com/pyth-network", label: "GitHub", type: "github" },
  ],
  switchboard: [
    { url: "https://switchboard.xyz", label: "Switchboard", type: "official" },
    { url: "https://docs.switchboard.xyz", label: "Docs", type: "docs" },
    { url: "https://github.com/switchboard-xyz", label: "GitHub", type: "github" },
  ],

  // ─── Liquid Staking ────────────────────────────────────
  marinade: [
    { url: "https://marinade.finance", label: "Marinade Finance", type: "official" },
    { url: "https://docs.marinade.finance", label: "Docs", type: "docs" },
    { url: "https://github.com/marinade-finance", label: "GitHub", type: "github" },
  ],
  "liquid-staking": [
    { url: "https://marinade.finance", label: "Marinade Finance", type: "official" },
    { url: "https://jito.network", label: "Jito", type: "official" },
  ],

  // ─── Perpetuals ────────────────────────────────────────
  drift: [
    { url: "https://www.drift.trade", label: "Drift Protocol", type: "official" },
    { url: "https://docs.drift.trade", label: "Docs", type: "docs" },
    { url: "https://github.com/drift-labs", label: "GitHub", type: "github" },
  ],
  perpetuals: [
    { url: "https://www.drift.trade", label: "Drift", type: "official" },
    { url: "https://zeta.markets", label: "Zeta Markets", type: "official" },
  ],

  // ─── Lending ───────────────────────────────────────────
  lending: [
    { url: "https://solend.fi", label: "Solend", type: "official" },
    { url: "https://marginfi.com", label: "marginfi", type: "official" },
    { url: "https://kamino.finance", label: "Kamino Finance", type: "official" },
  ],

  // ─── NFTs & Compression ────────────────────────────────
  "compressed-nft": [
    { url: "https://www.metaplex.com/bubblegum", label: "Metaplex Bubblegum", type: "official" },
    { url: "https://developers.metaplex.com/bubblegum", label: "Docs", type: "docs" },
  ],
  metaplex: [
    { url: "https://www.metaplex.com", label: "Metaplex", type: "official" },
    { url: "https://developers.metaplex.com", label: "Docs", type: "docs" },
    { url: "https://github.com/metaplex-foundation", label: "GitHub", type: "github" },
  ],

  // ─── Infrastructure & Dev Tools ────────────────────────
  anchor: [
    { url: "https://www.anchor-lang.com", label: "Anchor", type: "official" },
    { url: "https://www.anchor-lang.com/docs", label: "Docs", type: "docs" },
    { url: "https://github.com/coral-xyz/anchor", label: "GitHub", type: "github" },
  ],
  helius: [
    { url: "https://helius.dev", label: "Helius", type: "official" },
    { url: "https://docs.helius.dev", label: "Docs", type: "docs" },
  ],
  "solana-explorer": [
    { url: "https://explorer.solana.com", label: "Solana Explorer", type: "official" },
  ],
  "solana-cli": [
    { url: "https://docs.solanalabs.com/cli", label: "Solana CLI Docs", type: "docs" },
    { url: "https://github.com/anza-xyz/agave", label: "Agave (CLI source)", type: "github" },
  ],
  "solana-playground": [
    { url: "https://beta.solpg.io", label: "Solana Playground", type: "official" },
    { url: "https://github.com/solana-playground/solana-playground", label: "GitHub", type: "github" },
  ],

  // ─── Wallets ───────────────────────────────────────────
  phantom: [
    { url: "https://phantom.app", label: "Phantom", type: "official" },
  ],
  backpack: [
    { url: "https://backpack.app", label: "Backpack", type: "official" },
    { url: "https://github.com/coral-xyz/backpack", label: "GitHub", type: "github" },
  ],
  "wallet-adapter": [
    { url: "https://github.com/anza-xyz/wallet-adapter", label: "Wallet Adapter", type: "github" },
    { url: "https://anza-xyz.github.io/wallet-adapter/", label: "Demo", type: "official" },
  ],

  // ─── Token Infrastructure ─────────────────────────────
  "token-program": [
    { url: "https://spl.solana.com/token", label: "SPL Token", type: "docs" },
    { url: "https://github.com/solana-labs/solana-program-library", label: "GitHub", type: "github" },
  ],
  "token-2022": [
    { url: "https://spl.solana.com/token-2022", label: "Token-2022 Docs", type: "docs" },
  ],
  "token-extensions": [
    { url: "https://solana.com/developers/guides/token-extensions", label: "Token Extensions Guide", type: "docs" },
  ],

  // ─── ZK Compression ───────────────────────────────────
  "zk-compression": [
    { url: "https://www.zkcompression.com", label: "ZK Compression", type: "official" },
    { url: "https://www.lightprotocol.com", label: "Light Protocol", type: "official" },
    { url: "https://github.com/Lightprotocol", label: "GitHub", type: "github" },
  ],
  "light-protocol": [
    { url: "https://www.lightprotocol.com", label: "Light Protocol", type: "official" },
    { url: "https://docs.lightprotocol.com", label: "Docs", type: "docs" },
  ],

  // ─── Core Solana ──────────────────────────────────────
  "proof-of-history": [
    { url: "https://solana.com/news/proof-of-history", label: "PoH Explained", type: "docs" },
  ],
  "solana-runtime": [
    { url: "https://docs.solanalabs.com/runtime", label: "Runtime Docs", type: "docs" },
  ],
  sealevel: [
    { url: "https://medium.com/solana-labs/sealevel-parallel-processing-thousands-of-smart-contracts-d814b378192", label: "Sealevel Explained", type: "docs" },
  ],

  // ─── Ecosystem Projects ───────────────────────────────
  dialect: [
    { url: "https://www.dialect.to", label: "Dialect", type: "official" },
  ],
  "magic-eden": [
    { url: "https://magiceden.io", label: "Magic Eden", type: "official" },
  ],
  tensor: [
    { url: "https://www.tensor.trade", label: "Tensor", type: "official" },
  ],
  jito: [
    { url: "https://jito.network", label: "Jito", type: "official" },
    { url: "https://docs.jito.network", label: "Docs", type: "docs" },
    { url: "https://github.com/jito-foundation", label: "GitHub", type: "github" },
  ],
  wormhole: [
    { url: "https://wormhole.com", label: "Wormhole", type: "official" },
    { url: "https://docs.wormhole.com", label: "Docs", type: "docs" },
  ],
  squads: [
    { url: "https://squads.so", label: "Squads", type: "official" },
    { url: "https://docs.squads.so", label: "Docs", type: "docs" },
  ],
  realms: [
    { url: "https://realms.today", label: "Realms", type: "official" },
    { url: "https://github.com/solana-labs/governance-ui", label: "GitHub", type: "github" },
  ],

  // ─── Superteam ─────────────────────────────────────────
  "solana-ecosystem": [
    { url: "https://superteam.fun", label: "Superteam", type: "superteam" },
    { url: "https://solana.com/ecosystem", label: "Solana Ecosystem", type: "official" },
  ],

  // ─── Blinks & Actions ─────────────────────────────────
  blinks: [
    { url: "https://solana.com/docs/advanced/actions", label: "Solana Actions & Blinks", type: "docs" },
  ],
  "solana-actions": [
    { url: "https://solana.com/docs/advanced/actions", label: "Actions Docs", type: "docs" },
    { url: "https://github.com/solana-developers/solana-actions", label: "GitHub", type: "github" },
  ],

  // ─── DLMM / Specific DeFi ─────────────────────────────
  dlmm: [
    { url: "https://docs.meteora.ag/dlmm/overview", label: "Meteora DLMM", type: "docs" },
    { url: "https://meteora.ag", label: "Meteora", type: "official" },
  ],
  clmm: [
    { url: "https://www.orca.so", label: "Orca (CLMM Pioneer on Solana)", type: "official" },
    { url: "https://raydium.io/clmm", label: "Raydium CLMM", type: "official" },
  ],
};

/**
 * Get external links for a given term ID.
 * Returns empty array if no links mapped.
 */
export function getExternalLinks(termId: string): ExternalLink[] {
  return PROTOCOL_LINKS[termId] ?? [];
}

/**
 * Check if a term has external links.
 */
export function hasExternalLinks(termId: string): boolean {
  return termId in PROTOCOL_LINKS;
}
