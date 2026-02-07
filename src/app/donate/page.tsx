"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { Heart, Copy, Check, PawPrint, TrendingUp, Users, ShieldCheck } from "lucide-react";
import { GlassContainer } from "@/components/ui/GlassContainer";

export default function DonatePage() {
  const [copied, setCopied] = useState(false);
  const pixKey = "financeiro@adotapet.org"; // Exemplo de chave Pix

  const handleCopy = () => {
    navigator.clipboard.writeText(pixKey);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="min-h-screen pt-32 pb-20 px-6 bg-foreground/[0.02]">
      <div className="max-w-6xl mx-auto">
        
        <div className="text-center mb-16 space-y-4">
          <motion.div 
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            className="w-20 h-20 bg-secondary/10 text-secondary rounded-full flex items-center justify-center mx-auto mb-6"
          >
            <Heart size={40} fill="currentColor" />
          </motion.div>
          <h1 className="text-5xl font-outfit font-extrabold">Ajude-nos a salvar <span className="text-secondary text-glow-secondary">mais vidas</span></h1>
          <p className="text-xl text-foreground/50 max-w-2xl mx-auto">
            100% das doações são destinadas à compra de ração, medicamentos e melhorias nos abrigos parceiros.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
          
          {/* Donation Progress & Impact */}
          <div className="space-y-8">
            <GlassContainer className="p-8!">
              <h3 className="text-2xl font-outfit font-bold mb-6 flex items-center gap-3">
                <TrendingUp className="text-secondary" /> Nosso Impacto em 2026
              </h3>
              <div className="grid grid-cols-2 gap-6">
                <div className="p-4 bg-foreground/[0.03] rounded-2xl">
                  <Users className="text-secondary mb-2" size={24} />
                  <p className="text-2xl font-black">1.2k+</p>
                  <p className="text-xs text-foreground/40 font-bold uppercase">Pets Adotados</p>
                </div>
                <div className="p-4 bg-foreground/[0.03] rounded-2xl">
                  <PawPrint className="text-secondary mb-2" size={24} />
                  <p className="text-2xl font-black">450kg</p>
                  <p className="text-xs text-foreground/40 font-bold uppercase">Ração Doadas</p>
                </div>
              </div>
            </GlassContainer>

            <div className="space-y-6">
              <h3 className="text-2xl font-outfit font-bold">Por que doar?</h3>
              {[
                { title: "Transparência Total", desc: "Relatórios mensais de custos e investimentos.", icon: <ShieldCheck size={20} /> },
                { title: "Direto ao Ponto", desc: "Sem taxas administrativas, o dinheiro vai para os abrigos.", icon: <Heart size={20} /> },
              ].map((item, idx) => (
                <div key={idx} className="flex gap-4 p-4 rounded-2xl hover:bg-white transition-colors border border-transparent hover:border-foreground/5 shadow-sm!">
                  <div className="mt-1 text-secondary">{item.icon}</div>
                  <div>
                    <h4 className="font-bold">{item.title}</h4>
                    <p className="text-sm text-foreground/50">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Pix Card */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
          >
            <GlassContainer className="p-10! border-secondary/20 bg-secondary/5 relative overflow-hidden ring-4 ring-secondary/10">
              <div className="absolute top-0 right-0 p-4 opacity-5 rotate-12">
                <Heart size={120} fill="currentColor" className="text-secondary" />
              </div>

              <div className="relative text-center">
                <p className="text-sm font-bold uppercase tracking-widest text-secondary mb-6">Doação Via Pix</p>
                
                {/* QR Code Placeholder - Em uma app real usaria a lib 'qrcode' */}
                <div className="w-64 h-64 bg-white rounded-3xl mx-auto mb-8 p-4 shadow-2xl flex items-center justify-center">
                   <div className="w-full h-full border-4 border-dashed border-foreground/10 rounded-2xl flex flex-col items-center justify-center text-foreground/20">
                      <PawPrint size={48} />
                      <p className="text-[10px] font-bold mt-2 uppercase">QR Code Bancário</p>
                   </div>
                </div>

                <div className="space-y-4">
                  <p className="text-xs font-bold text-foreground/40">Ou copie a chave Pix (E-mail):</p>
                  <button 
                    onClick={handleCopy}
                    className="w-full bg-white border border-foreground/5 py-4 px-6 rounded-2xl flex items-center justify-between hover:scale-[1.02] transition-all group"
                  >
                    <span className="font-mono text-primary font-bold">{pixKey}</span>
                    {copied ? <Check size={20} className="text-green-500" /> : <Copy size={20} className="text-foreground/30 group-hover:text-primary" />}
                  </button>
                </div>
                
                <p className="mt-8 text-[11px] text-foreground/40 font-medium italic">
                  *Ao doar, você concorda com nossos termos de transparência.
                </p>
              </div>
            </GlassContainer>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
