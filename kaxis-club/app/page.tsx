"use client";

import { useState } from "react";
import Navbar from "@/src/components/navbar";
import GlassPanel from "@/src/components/GlassPanel";
import GlitchHero from "@/src/components/GlitchHero";

export default function Home() {
  const [open, setOpen] = useState(false);
  const [content, setContent] = useState("Como funciona");

  const handleOpen = (section: string) => {
    setContent(section || "Como funciona");
    setOpen(true);
  };

  return (
    <main className="min-h-screen text-white bg-zinc-950 relative overflow-hidden">
      <Navbar onNavigate={handleOpen} />

      <section className="relative w-full h-screen flex items-center px-8 md:px-32">
        
        {/* 🃏 ANIMAÇÃO DE BARALHO (INTERATIVA) */}
        <div className="deck-container relative w-48 h-72 md:w-56 md:h-80 z-20 perspective-1000 cursor-pointer">
            
            {/* CSS Injetado para controlar os estados do baralho */}
            <style dangerouslySetInnerHTML={{ __html: `
                .playing-card {
                    transition: transform 0.6s cubic-bezier(0.34, 1.56, 0.64, 1);
                    transform-origin: bottom center;
                }
                
                /* Estado de Repouso (Levemente espalhadas como um maço na mesa) */
                .card-1 { transform: rotate(-4deg) translateX(-6px); z-index: 1; }
                .card-2 { transform: rotate(-2deg) translateX(-3px); z-index: 2; }
                .card-3 { transform: rotate(0deg) translateX(0px); z-index: 3; }
                .card-4 { transform: rotate(2deg) translateX(3px); z-index: 4; }
                .card-5 { transform: rotate(4deg) translateX(6px); z-index: 5; }

                /* Estado Ativo (Fanning/Leque) quando passa o mouse no container */
                .deck-container:hover .card-1 { transform: rotate(-24deg) translateX(-90px) translateY(15px); }
                .deck-container:hover .card-2 { transform: rotate(-12deg) translateX(-45px) translateY(0px); }
                .deck-container:hover .card-3 { transform: rotate(0deg) translateX(0px) translateY(-15px); }
                .deck-container:hover .card-4 { transform: rotate(12deg) translateX(45px) translateY(0px); }
                .deck-container:hover .card-5 { transform: rotate(24deg) translateX(90px) translateY(15px); }
            `}} />

            {/* Carta 1 */}
            <div className="playing-card card-1 absolute inset-0 rounded-2xl border border-white/10 bg-gradient-to-br from-zinc-800 to-zinc-900 shadow-2xl flex flex-col items-center justify-center">
                <div className="text-blue-500 text-4xl mb-2">♠</div>
                <span className="font-mono text-sm tracking-widest text-white/50">CASHBACK</span>
            </div>

            {/* Carta 2 */}
            <div className="playing-card card-2 absolute inset-0 rounded-2xl border border-white/10 bg-gradient-to-br from-zinc-800 to-zinc-900 shadow-2xl flex flex-col items-center justify-center">
                <div className="text-red-500 text-4xl mb-2">♥</div>
                <span className="font-mono text-sm tracking-widest text-white/50">DISCOUNT</span>
            </div>

            {/* Carta 3 (Centro/Frente) */}
            <div className="playing-card card-3 absolute inset-0 rounded-2xl border border-blue-500/30 bg-gradient-to-br from-zinc-700 to-zinc-800 shadow-[0_0_30px_rgba(59,130,246,0.15)] flex flex-col items-center justify-center">
                <div className="text-blue-400 text-5xl mb-2">♣</div>
                <span className="font-mono text-base font-bold tracking-widest text-white">PREMIUM</span>
            </div>

            {/* Carta 4 */}
            <div className="playing-card card-4 absolute inset-0 rounded-2xl border border-white/10 bg-gradient-to-br from-zinc-800 to-zinc-900 shadow-2xl flex flex-col items-center justify-center">
                <div className="text-red-500 text-4xl mb-2">♦</div>
                <span className="font-mono text-sm tracking-widest text-white/50">AGENTS</span>
            </div>

            {/* Carta 5 */}
            <div className="playing-card card-5 absolute inset-0 rounded-2xl border border-white/10 bg-gradient-to-br from-zinc-800 to-zinc-900 shadow-2xl flex flex-col items-center justify-center">
                <div className="text-blue-500 text-4xl mb-2">♠</div>
                <span className="font-mono text-sm tracking-widest text-white/50">COUPONS</span>
            </div>
        </div>

        <GlitchHero />
      </section>

      <GlassPanel
        isOpen={open}
        onOpen={() => setOpen(true)}
        onClose={() => setOpen(false)}
        content={content}
      />
    </main>
  );
}