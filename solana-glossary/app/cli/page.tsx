"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  Terminal,
  Copy,
  Check,
  ChevronRight,
  BookOpen,
  Download,
  Search,
  Globe,
  Code,
  Zap,
} from "lucide-react";
import Navbar from "@/src/components/layout/Navbar";
import Footer from "@/src/components/layout/Footer";
import SearchOverlay from "@/src/components/layout/SearchOverlay";
import { useGlossaryStore } from "@/src/store";
import { t } from "@/src/i18n";

function CodeBlock({
  code,
  language = "bash",
  title,
}: {
  code: string;
  language?: string;
  title?: string;
}) {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="rounded-xl overflow-hidden border border-white/5 my-4">
      {title && (
        <div className="px-4 py-2 bg-white/[0.03] border-b border-white/5 flex items-center justify-between">
          <span className="text-xs text-white/40 font-mono">{title}</span>
          <span className="text-[10px] text-white/20 font-mono uppercase">
            {language}
          </span>
        </div>
      )}
      <div className="relative">
        <pre className="p-4 bg-[#0A0A1B] overflow-x-auto">
          <code className="text-sm font-mono text-white/70 leading-relaxed whitespace-pre">
            {code}
          </code>
        </pre>
        <button
          onClick={handleCopy}
          className="absolute top-3 right-3 p-1.5 rounded-lg bg-white/5 hover:bg-white/10 text-white/30 hover:text-white transition-all"
        >
          {copied ? <Check size={14} /> : <Copy size={14} />}
        </button>
      </div>
    </div>
  );
}

function StepCard({
  number,
  title,
  description,
  children,
}: {
  number: number;
  title: string;
  description: string;
  children: React.ReactNode;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="mb-10"
    >
      <div className="flex items-start gap-4">
        <div className="shrink-0 w-10 h-10 rounded-xl bg-gradient-to-br from-[#9945FF] to-[#14F195] flex items-center justify-center text-white font-bold text-sm">
          {number}
        </div>
        <div className="flex-1">
          <h3 className="text-lg font-semibold text-white mb-1">{title}</h3>
          <p className="text-sm text-white/40 mb-4">{description}</p>
          {children}
        </div>
      </div>
    </motion.div>
  );
}

export default function CliPage() {
  const { locale } = useGlossaryStore();

  return (
    <main className="relative min-h-screen">
      <Navbar />
      <SearchOverlay />

      <div className="fixed inset-0 stars-bg pointer-events-none" />
      <div className="fixed inset-0 nebula-bg pointer-events-none opacity-30" />

      <div className="relative pt-28 pb-20 px-4">
        <div className="mx-auto max-w-4xl">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-12"
          >
            <div className="flex items-center gap-3 mb-4">
              <Terminal size={24} className="text-[#14F195]" />
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full glass text-xs font-mono text-[#14F195]">
                CLI Guide
              </div>
            </div>
            <h1 className="text-4xl sm:text-5xl font-bold text-white leading-tight">
              Solana Glossary
              <br />
              <span className="gradient-text">via CLI</span>
            </h1>
            <p className="text-white/40 mt-4 max-w-2xl text-lg leading-relaxed">
              Guia passo a passo para usar o Solana Glossary SDK diretamente do
              seu terminal. Instale, explore, busque e integre 1001 termos do
              ecossistema Solana no seu workflow de desenvolvimento.
            </p>
          </motion.div>

          {/* Quick Overview */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="glass rounded-2xl p-6 mb-10"
          >
            <h2 className="text-sm font-semibold text-white/60 uppercase tracking-wider mb-4">
              O que você vai aprender
            </h2>
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3">
              {[
                {
                  icon: Download,
                  text: "Instalar o SDK",
                  color: "#9945FF",
                },
                {
                  icon: Search,
                  text: "Buscar termos",
                  color: "#14F195",
                },
                {
                  icon: Code,
                  text: "Integrar no código",
                  color: "#00D1FF",
                },
                {
                  icon: Globe,
                  text: "Usar i18n (pt/en/es)",
                  color: "#F59E0B",
                },
              ].map((item, i) => {
                const Icon = item.icon;
                return (
                  <div
                    key={i}
                    className="flex items-center gap-3 px-3 py-2 rounded-lg bg-white/[0.03]"
                  >
                    <Icon size={16} style={{ color: item.color }} />
                    <span className="text-sm text-white/60">{item.text}</span>
                  </div>
                );
              })}
            </div>
          </motion.div>

          {/* Prerequisites */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.15 }}
            className="glass rounded-2xl p-6 sm:p-8 mb-10"
          >
            <div className="flex items-center gap-2 mb-4">
              <Zap size={18} className="text-[#F59E0B]" />
              <h2 className="text-lg font-semibold text-white">Pré-requisitos</h2>
            </div>
            <ul className="space-y-2 text-sm text-white/50">
              <li className="flex items-start gap-2">
                <ChevronRight size={14} className="text-[#14F195] mt-0.5 shrink-0" />
                <span>
                  <strong className="text-white/70">Node.js 18+</strong> — Para executar scripts
                  TypeScript/JavaScript
                </span>
              </li>
              <li className="flex items-start gap-2">
                <ChevronRight size={14} className="text-[#14F195] mt-0.5 shrink-0" />
                <span>
                  <strong className="text-white/70">npm ou pnpm</strong> — Gerenciador de pacotes
                </span>
              </li>
              <li className="flex items-start gap-2">
                <ChevronRight size={14} className="text-[#14F195] mt-0.5 shrink-0" />
                <span>
                  <strong className="text-white/70">Solana CLI (opcional)</strong> — Para quem quer
                  integrar com programas on-chain
                </span>
              </li>
            </ul>
          </motion.div>

          {/* Steps */}
          <div className="space-y-2">
            <StepCard
              number={1}
              title="Instala o Solana Glossary SDK"
              description="O SDK está disponível como pacote npm. Instale no seu projeto ou crie um novo."
            >
              <CodeBlock
                title="Novo projeto"
                code={`# Crie um novo diretório
mkdir meu-glossario && cd meu-glossario

# Inicialize o projeto
npm init -y

# Instale o SDK
npm install @stbr/solana-glossary`}
              />
              <CodeBlock
                title="Em projeto existente"
                code={`npm install @stbr/solana-glossary`}
              />
            </StepCard>

            <StepCard
              number={2}
              title="Explore todos os termos"
              description="Carregue os termos e explore as categorias disponíveis."
            >
              <CodeBlock
                title="explore.mjs"
                language="javascript"
                code={`import { allTerms } from '@stbr/solana-glossary'

// Quantos termos temos?
console.log(\`📚 Total: \${allTerms.length} termos\`)

// Categorias únicas
const categories = [...new Set(allTerms.map(t => t.category))]
console.log(\`📂 Categorias: \${categories.length}\`)
categories.forEach(cat => {
  const count = allTerms.filter(t => t.category === cat).length
  console.log(\`   • \${cat}: \${count} termos\`)
})

// Termos com mais conexões
const topConnected = [...allTerms]
  .sort((a, b) => (b.related?.length ?? 0) - (a.related?.length ?? 0))
  .slice(0, 10)

console.log('\\n🔗 Top 10 mais conectados:')
topConnected.forEach(t => {
  console.log(\`   \${t.term} — \${t.related?.length ?? 0} conexões\`)
})`}
              />
              <CodeBlock
                title="Execute"
                code={`node explore.mjs`}
              />
              <div className="glass rounded-xl p-4 mt-4">
                <p className="text-xs text-white/30 font-mono">
                  📚 Total: 1001 termos
                  <br />
                  📂 Categorias: 14
                  <br />
                  &nbsp;&nbsp; • core-protocol: 86 termos
                  <br />
                  &nbsp;&nbsp; • defi: 135 termos
                  <br />
                  &nbsp;&nbsp; • programming-model: 69 termos
                  <br />
                  &nbsp;&nbsp; • ...
                </p>
              </div>
            </StepCard>

            <StepCard
              number={3}
              title="Busque termos específicos"
              description="Use as funções getTerm() e searchTerms() para encontrar definições rapidamente."
            >
              <CodeBlock
                title="search.mjs"
                language="javascript"
                code={`import { getTerm, searchTerms } from '@stbr/solana-glossary'

// Buscar por ID exato
const pda = getTerm('pda')
console.log('📖 PDA:', pda?.term)
console.log('   Definição:', pda?.definition)
console.log('   Categoria:', pda?.category)
console.log('   Aliases:', pda?.aliases?.join(', '))
console.log('   Relacionados:', pda?.related?.join(', '))

// Busca fuzzy
console.log('\\n🔍 Busca: "proof of history"')
const results = searchTerms('proof of history')
results.forEach(r => {
  console.log(\`   [\${r.category}] \${r.term}\`)
})

// Buscar todos os termos de uma categoria
console.log('\\n📂 Categoria: DeFi')
const defiTerms = searchTerms('').filter(t => t.category === 'defi')
console.log(\`   \${defiTerms.length} termos encontrados\`)`}
              />
              <CodeBlock title="Execute" code={`node search.mjs`} />
            </StepCard>

            <StepCard
              number={4}
              title="Use i18n (Internacionalização)"
              description="O SDK suporta pt-BR, es e en. Acesse as traduções diretamente."
            >
              <CodeBlock
                title="i18n.mjs"
                language="javascript"
                code={`import { getTerm } from '@stbr/solana-glossary'
import ptTranslations from '@stbr/solana-glossary/data/i18n/pt.json'
import esTranslations from '@stbr/solana-glossary/data/i18n/es.json'

const termId = 'proof-of-history'
const term = getTerm(termId)

console.log('🇺🇸 EN:', term?.term)
console.log('   ', term?.definition?.slice(0, 80) + '...')

const ptTerm = ptTranslations[termId]
if (ptTerm) {
  console.log('\\n🇧🇷 PT:', ptTerm.term)
  console.log('   ', ptTerm.definition?.slice(0, 80) + '...')
}

const esTerm = esTranslations[termId]
if (esTerm) {
  console.log('\\n🇪🇸 ES:', esTerm.term)
  console.log('   ', esTerm.definition?.slice(0, 80) + '...')
}`}
              />
            </StepCard>

            <StepCard
              number={5}
              title="Integre com o Solana CLI"
              description="Combine o glossário com o Solana CLI para criar um assistente de terminal."
            >
              <CodeBlock
                title="Instale o Solana CLI"
                code={`# Instale o Solana CLI (se ainda não tem)
sh -c "$(curl -sSfL https://release.anza.xyz/stable/install)"

# Verifique a instalação
solana --version

# Configure para devnet (para testes)
solana config set --url devnet

# Verifique seu endereço
solana address`}
              />

              <CodeBlock
                title="glossary-cli.mjs — Assistente de terminal"
                language="javascript"
                code={`#!/usr/bin/env node
import { getTerm, searchTerms, allTerms } from '@stbr/solana-glossary'

const args = process.argv.slice(2)
const command = args[0]
const query = args.slice(1).join(' ')

switch (command) {
  case 'lookup':
  case 'l':
    const term = getTerm(query)
    if (term) {
      console.log(\`\\n✨ \${term.term}\`)
      console.log(\`📂 Categoria: \${term.category}\`)
      console.log(\`📖 \${term.definition}\`)
      if (term.aliases?.length)
        console.log(\`🏷️  Aliases: \${term.aliases.join(', ')}\`)
      if (term.related?.length)
        console.log(\`🔗 Relacionados: \${term.related.join(', ')}\`)
    } else {
      console.log(\`❌ Termo "\${query}" não encontrado\`)
      console.log('💡 Tente: node glossary-cli.mjs search ' + query)
    }
    break

  case 'search':
  case 's':
    const results = searchTerms(query)
    console.log(\`\\n🔍 Resultados para "\${query}" (\${results.length}):\\n\`)
    results.slice(0, 15).forEach((r, i) => {
      console.log(\`  \${i + 1}. [\${r.category}] \${r.term}\`)
      console.log(\`     \${r.definition.slice(0, 100)}...\\n\`)
    })
    break

  case 'category':
  case 'cat':
    const catTerms = allTerms.filter(t => t.category === query)
    if (catTerms.length) {
      console.log(\`\\n📂 \${query} (\${catTerms.length} termos):\\n\`)
      catTerms.forEach(t => console.log(\`  • \${t.term}\`))
    } else {
      console.log('Categorias:', [...new Set(allTerms.map(t => t.category))].join(', '))
    }
    break

  case 'stats':
    const cats = [...new Set(allTerms.map(t => t.category))]
    const totalRefs = allTerms.reduce((s, t) => s + (t.related?.length ?? 0), 0)
    console.log(\`\\n📊 Solana Glossary Stats\`)
    console.log(\`   Termos: \${allTerms.length}\`)
    console.log(\`   Categorias: \${cats.length}\`)
    console.log(\`   Conexões: \${totalRefs}\`)
    console.log(\`   Idiomas: 3 (en, pt-BR, es)\`)
    break

  default:
    console.log(\`
🌌 Solana Glossary CLI

Uso:
  node glossary-cli.mjs lookup <term-id>     Busca um termo pelo ID
  node glossary-cli.mjs search <query>       Busca fuzzy
  node glossary-cli.mjs category <name>      Lista termos de uma categoria
  node glossary-cli.mjs stats                Estatísticas do glossário

Exemplos:
  node glossary-cli.mjs lookup pda
  node glossary-cli.mjs search "proof of history"
  node glossary-cli.mjs cat defi
  node glossary-cli.mjs stats
\`)
}`}
              />
              <CodeBlock
                title="Teste o CLI"
                code={`# Veja as estatísticas
node glossary-cli.mjs stats

# Busque um termo
node glossary-cli.mjs lookup pda

# Busca fuzzy
node glossary-cli.mjs search "proof of history"

# Explore uma categoria
node glossary-cli.mjs cat defi`}
              />
            </StepCard>

            <StepCard
              number={6}
              title="Construa um RAG Pipeline (Avançado)"
              description="Use o glossário como contexto para LLMs — perfeito para agentes Solana."
            >
              <CodeBlock
                title="rag-context.mjs"
                language="javascript"
                code={`import { getTerm, allTerms } from '@stbr/solana-glossary'

/**
 * Gera contexto de glossário para um prompt de LLM.
 * Ideal para MCP servers, RAG pipelines, ou assistentes AI.
 */
function buildGlossaryContext(termIds) {
  const context = termIds
    .map(id => {
      const term = getTerm(id)
      if (!term) return null
      return \`**\${term.term}** [\${term.category}]: \${term.definition}\`
    })
    .filter(Boolean)
    .join('\\n\\n')

  return \`## Solana Glossary Context\\n\\n\${context}\`
}

// Exemplo: contexto para explicar DeFi em Solana
const defiContext = buildGlossaryContext([
  'amm', 'dex', 'liquidity-pool', 'swap',
  'impermanent-loss', 'yield-farming', 'oracle',
  'jupiter', 'raydium', 'orca'
])

console.log(defiContext)
console.log('\\n---')
console.log(\`Total de tokens de contexto: ~\${defiContext.length} chars\`)`}
              />
            </StepCard>
          </div>

          {/* Reproduzibility Note */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="glass rounded-2xl p-6 sm:p-8 mt-12"
            style={{ borderColor: "rgba(20, 241, 149, 0.15)" }}
          >
            <div className="flex items-center gap-2 mb-4">
              <BookOpen size={18} className="text-[#14F195]" />
              <h2 className="text-lg font-semibold text-white">
                🔄 Reproduzibilidade
              </h2>
            </div>
            <p className="text-sm text-white/50 leading-relaxed mb-4">
              Todos os fluxos acima podem ser reproduzidos em qualquer ambiente
              com Node.js 18+. O SDK é determinístico — os mesmos comandos
              retornam os mesmos resultados, permitindo testes automatizados e
              integração contínua.
            </p>
            <CodeBlock
              title="Teste de reproduzibilidade"
              code={`# Crie um projeto limpo e teste tudo de uma vez
mkdir test-glossary && cd test-glossary
npm init -y
npm install @stbr/solana-glossary

# Rode o teste
node -e "
  const g = require('@stbr/solana-glossary');
  console.log('✅ Termos:', g.allTerms.length);
  console.log('✅ getTerm:', g.getTerm('pda')?.term);
  console.log('✅ search:', g.searchTerms('sol').length, 'resultados');
  console.log('🎉 Tudo funcionando!');
"`}
            />
          </motion.div>

          {/* Links */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mt-10 flex flex-wrap gap-3 justify-center"
          >
            <a
              href="https://github.com/solanabr/solana-glossary"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl glass text-white/60 text-sm font-medium hover:text-white transition-all"
            >
              <Code size={16} />
              GitHub do SDK
            </a>
            <a
              href="https://docs.solanalabs.com/cli"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl glass text-white/60 text-sm font-medium hover:text-white transition-all"
            >
              <Terminal size={16} />
              Solana CLI Docs
            </a>
          </motion.div>
        </div>
      </div>

      <Footer />
    </main>
  );
}
