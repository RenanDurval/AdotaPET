"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { PawPrint, Mail, Lock, ArrowRight, Github } from "lucide-react";
import { GlassContainer } from "@/components/ui/GlassContainer";
import Link from "next/link";
import { supabase } from "@/lib/supabase";
import { useRouter } from "next/navigation";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const router = useRouter();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    try {
      const { error: authError } = await supabase.auth.signInWithPassword({
        email,
        password,
      });

      if (authError) throw authError;

      router.push("/dashboard/shelter");
      router.refresh();
    } catch (err: any) {
      setError(err.message || "Erro ao fazer login. Verifique suas credenciais.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-foreground/[0.02] p-6">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-md"
      >
        <div className="flex flex-col items-center mb-10">
          <div className="bg-primary p-3 rounded-2xl text-white mb-4 shadow-lg shadow-primary/20">
            <PawPrint size={32} />
          </div>
          <h1 className="text-3xl font-outfit font-extrabold text-center">
            Bem-vindo ao <span className="text-primary">Adota PET</span>
          </h1>
          <p className="text-foreground/50 text-center mt-2">
            Acesse sua conta de abrigo para gerenciar seus animais.
          </p>
        </div>

        <GlassContainer className="p-8!">
          <form onSubmit={handleLogin} className="space-y-6">
            {error && (
              <div className="p-4 bg-red-500/10 border border-red-500/20 rounded-xl text-red-500 text-sm font-bold">
                {error}
              </div>
            )}

            <div className="space-y-2">
              <label className="text-sm font-bold text-foreground/60 ml-1">E-mail</label>
              <div className="relative">
                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-foreground/30" size={20} />
                <input 
                  type="email" 
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="seu@email.com"
                  className="w-full pl-12 pr-4 py-4 bg-white rounded-2xl border border-foreground/5 shadow-sm focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all font-medium"
                  required
                />
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-bold text-foreground/60 ml-1">Senha</label>
              <div className="relative">
                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-foreground/30" size={20} />
                <input 
                  type="password" 
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full pl-12 pr-4 py-4 bg-white rounded-2xl border border-foreground/5 shadow-sm focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all font-medium"
                  required
                />
              </div>
            </div>

            <button 
              type="submit"
              disabled={loading}
              className="w-full py-4 bg-primary text-white rounded-2xl font-bold text-lg shadow-xl shadow-primary/20 hover:scale-[1.02] active:scale-[0.98] transition-all flex items-center justify-center gap-2 group disabled:opacity-50 disabled:hover:scale-100"
            >
              {loading ? "Entrando..." : (
                <>
                  Entrar no Painel <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
                </>
              )}
            </button>
          </form>

          <div className="relative my-8">
            <div className="absolute inset-0 flex items-center">
              <span className="w-full border-t border-foreground/5"></span>
            </div>
            <div className="relative flex justify-center text-xs uppercase">
              <span className="bg-white px-2 text-foreground/30 font-bold tracking-wider">Ou continue com</span>
            </div>
          </div>

          <button className="w-full py-4 bg-white border border-foreground/5 rounded-2xl font-bold flex items-center justify-center gap-3 hover:bg-foreground/[0.02] transition-colors shadow-sm mb-4">
            <Github size={20} /> GitHub
          </button>

          <p className="text-center text-sm text-foreground/50 mt-8">
            Ainda não tem conta? <Link href="/register" className="text-primary font-bold hover:underline">Cadastre seu abrigo</Link>
          </p>
        </GlassContainer>
      </motion.div>
    </div>
  );
}
