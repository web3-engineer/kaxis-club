"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Search, Globe, Sparkles, Compass, Terminal, Menu, X } from "lucide-react";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useGlossaryStore } from "@/src/store";
import { t } from "@/src/i18n";
import type { Locale } from "@/src/types";

const navLinks = [
  { href: "/explore", labelKey: "nav.explore", icon: Compass },
  { href: "/universe", labelKey: "nav.universe", icon: Sparkles },
  { href: "/cli", labelKey: "nav.cli", icon: Terminal },
];

const localeLabels: Record<Locale, string> = {
  pt: "PT",
  en: "EN",
  es: "ES",
};

export default function Navbar() {
  const pathname = usePathname();
  const { locale, setLocale, setSearchOpen } = useGlossaryStore();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [localeMenuOpen, setLocaleMenuOpen] = useState(false);

  const isActive = (href: string) => pathname === href;

  return (
    <nav className="fixed top-0 left-0 w-full z-50">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mt-4 rounded-2xl glass px-4 sm:px-6 py-3">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <Link href="/" className="flex items-center gap-3 group">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-[#9945FF] to-[#14F195] flex items-center justify-center text-white font-bold text-sm group-hover:scale-110 transition-transform">
                S
              </div>
              <span className="font-semibold text-white hidden sm:block">
                Solana <span className="gradient-text">Glossary</span>
              </span>
            </Link>

            {/* Desktop Nav */}
            <div className="hidden md:flex items-center gap-1">
              {navLinks.map((link) => {
                const Icon = link.icon;
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    className={`flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium transition-all ${
                      isActive(link.href)
                        ? "bg-[#9945FF]/20 text-white"
                        : "text-white/60 hover:text-white hover:bg-white/5"
                    }`}
                  >
                    <Icon size={16} />
                    {t(locale, link.labelKey)}
                  </Link>
                );
              })}
            </div>

            {/* Actions */}
            <div className="flex items-center gap-2">
              {/* Search button */}
              <button
                onClick={() => setSearchOpen(true)}
                className="flex items-center gap-2 px-3 py-2 rounded-xl text-white/50 hover:text-white hover:bg-white/5 transition-all text-sm"
              >
                <Search size={16} />
                <span className="hidden lg:inline text-white/40">
                  {t(locale, "nav.search")}
                </span>
                <kbd className="hidden lg:inline-flex items-center gap-0.5 px-1.5 py-0.5 rounded bg-white/5 text-[10px] text-white/30 font-mono">
                  ⌘K
                </kbd>
              </button>

              {/* Locale switcher */}
              <div className="relative">
                <button
                  onClick={() => setLocaleMenuOpen(!localeMenuOpen)}
                  className="flex items-center gap-1.5 px-3 py-2 rounded-xl text-white/50 hover:text-white hover:bg-white/5 transition-all text-sm"
                >
                  <Globe size={14} />
                  <span className="font-mono text-xs">{localeLabels[locale]}</span>
                </button>
                <AnimatePresence>
                  {localeMenuOpen && (
                    <motion.div
                      initial={{ opacity: 0, y: -8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -8 }}
                      className="absolute right-0 top-full mt-2 glass rounded-xl overflow-hidden min-w-[80px]"
                    >
                      {(Object.keys(localeLabels) as Locale[]).map((loc) => (
                        <button
                          key={loc}
                          onClick={() => {
                            setLocale(loc);
                            setLocaleMenuOpen(false);
                          }}
                          className={`block w-full px-4 py-2 text-left text-sm transition-colors ${
                            locale === loc
                              ? "text-[#14F195] bg-[#14F195]/10"
                              : "text-white/60 hover:text-white hover:bg-white/5"
                          }`}
                        >
                          {localeLabels[loc]}
                        </button>
                      ))}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* Mobile menu toggle */}
              <button
                onClick={() => setMobileOpen(!mobileOpen)}
                className="md:hidden p-2 text-white/60 hover:text-white"
              >
                {mobileOpen ? <X size={20} /> : <Menu size={20} />}
              </button>
            </div>
          </div>

          {/* Mobile Nav */}
          <AnimatePresence>
            {mobileOpen && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: "auto", opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                className="md:hidden overflow-hidden"
              >
                <div className="pt-4 pb-2 space-y-1">
                  {navLinks.map((link) => {
                    const Icon = link.icon;
                    return (
                      <Link
                        key={link.href}
                        href={link.href}
                        onClick={() => setMobileOpen(false)}
                        className={`flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all ${
                          isActive(link.href)
                            ? "bg-[#9945FF]/20 text-white"
                            : "text-white/60 hover:text-white hover:bg-white/5"
                        }`}
                      >
                        <Icon size={18} />
                        {t(locale, link.labelKey)}
                      </Link>
                    );
                  })}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </nav>
  );
}
