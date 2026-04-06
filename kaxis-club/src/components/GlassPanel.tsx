"use client";

import { useState, ReactNode } from "react";

type Props = {
    // Mudei para ReactNode caso você queira passar HTML/Componentes em vez de apenas texto
    content: ReactNode; 
    isOpen?: boolean;
    onOpen?: () => void;
    onClose?: () => void;
};

export default function GlassSection({ content, isOpen, onClose }: Props) {
    const [mode, setMode] = useState<"default" | "max" | "min">("default");
    const isMinimized = mode === "min";

    if (isOpen === false) return null;

    return (
        // Usamos <section> para semântica. Ela agora ocupa a largura total no fluxo normal.
        <section
            className={`
                w-full glass transition-all duration-300 ease-out flex flex-col
                ${mode === "max" ? "min-h-screen rounded-none" : ""}
                ${mode === "default" ? "min-h-[70vh] rounded-3xl" : ""}
                ${mode === "min" ? "h-[60px] rounded-2xl opacity-80 overflow-hidden" : ""}
                p-6 mt-10
            `}
        >
            {/* 🍎 BOTÕES MACOS (Mantidos para controlar o tamanho da seção) */}
            <div className="flex items-center gap-2 mb-4">
                <button
                    onClick={() => {
                        if (onClose) onClose();
                        else setMode("min");
                    }}
                    className="w-3 h-3 rounded-full bg-red-500 hover:brightness-110 transition-all"
                    title={onClose ? "Fechar" : "Minimizar"}
                />
                <button
                    onClick={() => setMode("default")}
                    className="w-3 h-3 rounded-full bg-yellow-500 hover:brightness-110 transition-all"
                    title="Restaurar"
                />
                <button
                    onClick={() => setMode((prev) => (prev === "max" ? "default" : "max"))}
                    className="w-3 h-3 rounded-full bg-green-500 hover:brightness-110 transition-all"
                    title="Maximizar"
                />
            </div>

            {/* CONTEÚDO */}
            {!isMinimized && (
                <div className="flex-1 overflow-y-auto">
                    {/* Nota: Troquei renderContent() por {content} pois a função não existia no escopo anterior */}
                    {content}
                </div>
            )}
        </section>
    );
}