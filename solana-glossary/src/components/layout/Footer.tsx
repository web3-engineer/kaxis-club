"use client";

import { useGlossaryStore } from "@/src/store";
import { t } from "@/src/i18n";

export default function Footer() {
  const { locale } = useGlossaryStore();

  return (
    <footer className="relative border-t border-white/5 mt-auto">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-6 h-6 rounded-md bg-gradient-to-br from-[#9945FF] to-[#14F195] flex items-center justify-center text-white font-bold text-[10px]">
              S
            </div>
            <span className="text-sm text-white/40">
              {t(locale, "footer.powered")}{" "}
              <a
                href="https://github.com/solanabr/solana-glossary"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#14F195]/70 hover:text-[#14F195] transition-colors"
              >
                {t(locale, "footer.glossarySdk")}
              </a>
            </span>
          </div>
          <div className="text-sm text-white/30">
            {t(locale, "footer.builtBy")}{" "}
            <a
              href="https://twitter.com/SuperteamBR"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#9945FF]/70 hover:text-[#9945FF] transition-colors"
            >
              {t(locale, "footer.superteam")}
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
