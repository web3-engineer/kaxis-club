#!/usr/bin/env node

/**
 * Solana Glossary MCP Server
 * 
 * Model Context Protocol server that exposes the Solana Glossary
 * as tools for AI assistants (Claude, GPT, etc).
 * 
 * Usage:
 *   npx tsx mcp/server.ts
 * 
 * Or add to Claude Desktop config:
 *   {
 *     "mcpServers": {
 *       "solana-glossary": {
 *         "command": "npx",
 *         "args": ["tsx", "path/to/mcp/server.ts"]
 *       }
 *     }
 *   }
 */

import { allTerms, CATEGORY_COLORS, CATEGORIES } from '../src/lib/glossary';
import { searchGlossary, getTopTerms } from '../src/lib/search';
import { getExternalLinks } from '../src/lib/external-links';

// ─── MCP Protocol Types ──────────────────────────────────────
interface MCPRequest {
  jsonrpc: "2.0";
  id: number | string;
  method: string;
  params?: Record<string, unknown>;
}

interface MCPResponse {
  jsonrpc: "2.0";
  id: number | string;
  result?: unknown;
  error?: { code: number; message: string };
}

// ─── Tool Definitions ────────────────────────────────────────
const TOOLS = [
  {
    name: "glossary_lookup",
    description:
      "Look up a specific Solana term by its ID. Returns the full definition, category, aliases, and related terms.",
    inputSchema: {
      type: "object" as const,
      properties: {
        term_id: {
          type: "string",
          description:
            'The ID of the term to look up (e.g., "pda", "proof-of-history", "amm")',
        },
      },
      required: ["term_id"],
    },
  },
  {
    name: "glossary_search",
    description:
      "Search the Solana glossary with a fuzzy text query. Returns matching terms with definitions.",
    inputSchema: {
      type: "object" as const,
      properties: {
        query: {
          type: "string",
          description: "Search query (e.g., 'proof of history', 'token', 'DeFi')",
        },
        limit: {
          type: "number",
          description: "Maximum number of results (default: 10)",
        },
      },
      required: ["query"],
    },
  },
  {
    name: "glossary_category",
    description:
      "List all terms in a specific category. Categories include: core-protocol, programming-model, token-ecosystem, defi, zk-compression, infrastructure, security, dev-tools, network, blockchain-general, web3, programming-fundamentals, ai-ml, solana-ecosystem.",
    inputSchema: {
      type: "object" as const,
      properties: {
        category: {
          type: "string",
          description: "Category name (e.g., 'defi', 'core-protocol')",
        },
      },
      required: ["category"],
    },
  },
  {
    name: "glossary_stats",
    description:
      "Get statistics about the Solana Glossary: total terms, categories, connections, and top connected terms.",
    inputSchema: {
      type: "object" as const,
      properties: {},
    },
  },
  {
    name: "glossary_related",
    description:
      "Get all terms related to a given term ID. Useful for understanding concept connections in the Solana ecosystem.",
    inputSchema: {
      type: "object" as const,
      properties: {
        term_id: {
          type: "string",
          description: "The term ID to find related concepts for",
        },
      },
      required: ["term_id"],
    },
  },
  {
    name: "glossary_external_links",
    description:
      "Get external links (official sites, docs, GitHub) for a Solana protocol or project term.",
    inputSchema: {
      type: "object" as const,
      properties: {
        term_id: {
          type: "string",
          description: "The protocol/project term ID (e.g., 'jupiter', 'raydium', 'anchor')",
        },
      },
      required: ["term_id"],
    },
  },
];

// ─── Tool Handlers ───────────────────────────────────────────
function handleToolCall(name: string, args: Record<string, unknown>): string {
  const termMap = new Map(allTerms.map((t) => [t.id, t]));

  switch (name) {
    case "glossary_lookup": {
      const id = args.term_id as string;
      const term = termMap.get(id);
      if (!term)
        return `Term "${id}" not found. Try searching with glossary_search.`;

      const links = getExternalLinks(id);
      let result = `## ${term.term}\n\n`;
      result += `**Category:** ${term.category}\n`;
      result += `**Definition:** ${term.definition}\n`;
      if (term.aliases?.length)
        result += `**Aliases:** ${term.aliases.join(", ")}\n`;
      if (term.related?.length)
        result += `**Related:** ${term.related.join(", ")}\n`;
      if (links.length > 0) {
        result += `\n**External Links:**\n`;
        links.forEach((l) => (result += `- [${l.label}](${l.url}) (${l.type})\n`));
      }
      return result;
    }

    case "glossary_search": {
      const query = args.query as string;
      const limit = (args.limit as number) || 10;
      const results = searchGlossary(query).slice(0, limit);

      if (results.length === 0)
        return `No results found for "${query}".`;

      let output = `## Search: "${query}" (${results.length} results)\n\n`;
      results.forEach((t, i) => {
        output += `${i + 1}. **${t.term}** [${t.category}]\n`;
        output += `   ${t.definition.slice(0, 150)}...\n\n`;
      });
      return output;
    }

    case "glossary_category": {
      const category = args.category as string;
      const terms = allTerms.filter((t) => t.category === category);

      if (terms.length === 0) {
        return `Category "${category}" not found. Available: ${CATEGORIES.join(", ")}`;
      }

      let output = `## ${category} (${terms.length} terms)\n\n`;
      terms.forEach((t) => {
        output += `- **${t.term}**: ${t.definition.slice(0, 100)}...\n`;
      });
      return output;
    }

    case "glossary_stats": {
      const cats = [...new Set(allTerms.map((t) => t.category))];
      const totalRefs = allTerms.reduce(
        (s, t) => s + (t.related?.length ?? 0),
        0
      );
      const top = getTopTerms(5);

      let output = `## Solana Glossary Statistics\n\n`;
      output += `- **Total Terms:** ${allTerms.length}\n`;
      output += `- **Categories:** ${cats.length}\n`;
      output += `- **Total Connections:** ${totalRefs}\n`;
      output += `- **Languages:** 3 (English, Portuguese, Spanish)\n\n`;
      output += `### Category Breakdown\n`;
      cats.forEach((cat) => {
        const count = allTerms.filter((t) => t.category === cat).length;
        output += `- ${cat}: ${count} terms\n`;
      });
      output += `\n### Most Connected Terms\n`;
      top.forEach((t) => {
        output += `- ${t.term}: ${t.related?.length ?? 0} connections\n`;
      });
      return output;
    }

    case "glossary_related": {
      const id = args.term_id as string;
      const term = termMap.get(id);
      if (!term) return `Term "${id}" not found.`;

      const related = (term.related ?? [])
        .map((rid) => termMap.get(rid))
        .filter(Boolean);

      if (related.length === 0)
        return `${term.term} has no related terms.`;

      let output = `## Terms related to "${term.term}"\n\n`;
      related.forEach((r) => {
        output += `- **${r!.term}** [${r!.category}]: ${r!.definition.slice(0, 100)}...\n`;
      });
      return output;
    }

    case "glossary_external_links": {
      const id = args.term_id as string;
      const term = termMap.get(id);
      const links = getExternalLinks(id);

      if (!term) return `Term "${id}" not found.`;
      if (links.length === 0) return `No external links mapped for "${term.term}".`;

      let output = `## External Links: ${term.term}\n\n`;
      links.forEach((l) => {
        output += `- [${l.label}](${l.url}) — ${l.type}\n`;
      });
      return output;
    }

    default:
      return `Unknown tool: ${name}`;
  }
}

// ─── MCP Server Loop (stdio) ─────────────────────────────────
const SERVER_INFO = {
  name: "solana-glossary",
  version: "1.0.0",
  description: "Solana Glossary MCP Server — 1001 terms, 14 categories, search, and external links",
};

async function handleRequest(request: MCPRequest): Promise<MCPResponse> {
  switch (request.method) {
    case "initialize":
      return {
        jsonrpc: "2.0",
        id: request.id,
        result: {
          protocolVersion: "2024-11-05",
          serverInfo: SERVER_INFO,
          capabilities: {
            tools: {},
          },
        },
      };

    case "tools/list":
      return {
        jsonrpc: "2.0",
        id: request.id,
        result: { tools: TOOLS },
      };

    case "tools/call": {
      const params = request.params as {
        name: string;
        arguments: Record<string, unknown>;
      };
      const text = handleToolCall(params.name, params.arguments ?? {});
      return {
        jsonrpc: "2.0",
        id: request.id,
        result: {
          content: [{ type: "text", text }],
        },
      };
    }

    default:
      return {
        jsonrpc: "2.0",
        id: request.id,
        error: {
          code: -32601,
          message: `Method not found: ${request.method}`,
        },
      };
  }
}

// ─── stdio transport ─────────────────────────────────────────
process.stdin.setEncoding("utf-8");
let buffer = "";

process.stdin.on("data", async (chunk: string) => {
  buffer += chunk;
  
  // Process complete JSON-RPC messages separated by newlines
  const lines = buffer.split("\n");
  buffer = lines.pop() ?? "";

  for (const line of lines) {
    const trimmed = line.trim();
    if (!trimmed) continue;

    try {
      const request = JSON.parse(trimmed) as MCPRequest;
      
      // Handle notifications (no id)
      if (!request.id && request.method === "notifications/initialized") {
        continue;
      }

      const response = await handleRequest(request);
      process.stdout.write(JSON.stringify(response) + "\n");
    } catch (e) {
      const err = e as Error;
      process.stderr.write(`Error parsing request: ${err.message}\n`);
    }
  }
});

process.stderr.write(`🌌 Solana Glossary MCP Server started (${allTerms.length} terms)\n`);
