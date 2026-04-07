import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Solana Glossary — Interactive 3D Knowledge Explorer",
  description:
    "O glossário interativo mais completo do ecossistema Solana — 1001 termos, visualização 3D, busca inteligente e navegação por grafo de conhecimento. Explore, aprenda e construa.",
  keywords: [
    "Solana",
    "glossary",
    "blockchain",
    "web3",
    "DeFi",
    "cryptocurrency",
    "knowledge graph",
    "3D visualization",
  ],
  openGraph: {
    title: "Solana Glossary — Interactive 3D Knowledge Explorer",
    description:
      "1001 termos do ecossistema Solana com visualização 3D interativa, busca inteligente e navegação por grafo de conhecimento.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR" className="h-full antialiased">
      <head>
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800;900&family=JetBrains+Mono:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="min-h-full flex flex-col bg-[var(--background)] text-[var(--foreground)]">
        {children}
      </body>
    </html>
  );
}