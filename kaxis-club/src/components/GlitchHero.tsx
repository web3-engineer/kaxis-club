"use client";

import { useEffect, useState } from "react";

const mainText = "One Coupon. Infinite Cashbacks.";
const subTextBase = "agents • discounts • commerce";

// 🔥 Palavras 100% focadas em commerce e benefícios
const glitchWords = [
    "cashbacks",
    "discounts",
    "agents",
    "commerce",
    "cupons",
    "vantagens",
];

export default function PromoHero() {
    const [subText, setSubText] = useState(subTextBase);

    useEffect(() => {
        const interval = setInterval(() => {
            runGlitch();
        }, 3000);

        return () => clearInterval(interval);
    }, []);

    const runGlitch = () => {
        let iterations = 0;

        const glitchInterval = setInterval(() => {
            const word =
                glitchWords[Math.floor(Math.random() * glitchWords.length)];

            const mixed = subTextBase
                .split("")
                .map((char, i) => {
                    // injeta palavras dentro do texto
                    if (Math.random() < 0.25) {
                        return word[i % word.length];
                    }

                    // 🔥 Efeito visual de "gerando cupom" (letras e números aleatórios)
                    if (Math.random() < 0.15) {
                        const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";
                        return chars[Math.floor(Math.random() * chars.length)];
                    }

                    return char;
                })
                .join("");

            setSubText(mixed);

            iterations++;

            if (iterations > 8) {
                clearInterval(glitchInterval);
                setSubText(subTextBase);
            }
        }, 60);
    };

    return (
        <div className="absolute bottom-8 right-8 flex flex-col items-end gap-2 text-right z-10">
            
            {/* 🛍️ Tag Premium/Commerce */}
            <div className="mb-1 px-3 py-1 bg-blue-500/10 border border-blue-500/30 rounded text-blue-400 font-mono text-xs md:text-sm uppercase tracking-widest shadow-[0_0_10px_rgba(59,130,246,0.2)]">
                Clube de Benefícios Ativo
            </div>

            {/* ✨ HIGHLIGHT */}
            <h1 className="text-3xl md:text-5xl font-light tracking-wide text-white">
                {mainText}
            </h1>

            {/* 🎫 SUBTÍTULO (agora com efeito de "código promocional" piscando) */}
            <h2 className="text-lg md:text-xl font-mono tracking-widest text-white/80 transition-colors duration-300">
                {subText}
            </h2>

        </div>
    );
}