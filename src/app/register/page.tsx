"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { PawPrint, Mail, Lock, User, ArrowRight, Github } from "lucide-react";
import { GlassContainer } from "@/components/ui/GlassContainer";
import Link from "next/link";
import { supabase } from "@/lib/supabase";
import { useRouter } from "next/navigation";

export default function RegisterPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const router = useRouter();

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    try {
      const { error: authError } = await supabase.auth.signUp({
        email,
        password,
        options: {
          data: {
            full_name: name,
          }
        }
      });

      if (authError) throw authError;

      alert("Cadastro realizado! Verifique seu e-mail para confirmar a conta.");
      router.push("/login");
    } catch (err: any) {
      setError(err.message || "Erro ao realizar cadastro.");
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
            Cadastre seu <span className="text-primary">Abrigo</span>
          </h1>
          <p className="text-foreground/50 text-center mt-2">
            Junte-se à nossa rede e ajude mais animais a encontrarem um lar.
          </p>
        </div>

        <GlassContainer className="p-8!">
          <form onSubmit={handleRegister} className="space-y-6">
            {error && (
              <div className="p-4 bg-red-500/10 border border-red-500/20 rounded-xl text-red-500 text-sm font-bold">
                {error}
              </div>
            )}

            <div className="space-y-2">
              <label className="text-sm font-bold text-foreground/60 ml-1">Nome do Abrigo</label>
              <div className="relative">
                <User className="absolute left-4 top-1/2 -translate-y-1/2 text-foreground/30" size={20} />
                <input 
                  type="text" 
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Nome do Abrigo ou ONG"
                  className="w-full pl-12 pr-4 py-4 bg-white rounded-2xl border border-foreground/5 shadow-sm focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all font-medium"
                  required
                />
              </div>
            </div>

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
                  placeholder="Mínimo 6 caracteres"
                  className="w-full pl-12 pr-4 py-4 bg-white rounded-2xl border border-foreground/5 shadow-sm focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all font-medium"
                  required
                  minLength={6}
                />
              </div>
            </div>

            <button 
              type="submit"
              disabled={loading}
              className="w-full py-4 bg-primary text-white rounded-2xl font-bold text-lg shadow-xl shadow-primary/20 hover:scale-[1.02] active:scale-[0.98] transition-all flex items-center justify-center gap-2 group disabled:opacity-50 disabled:hover:scale-100"
            >
              {loading ? "Criando conta..." : (
                <>
                  Criar Conta <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
                </>
              )}
            </button>
          </form>

          <div className="relative my-8">
            <div className="absolute inset-0 flex items-center">
              <span className="w-full border-t border-foreground/5"></span>
            </div>
            <div className="relative flex justify-center text-xs uppercase">
              <span className="bg-white px-2 text-foreground/30 font-bold tracking-wider">Ou</span>
            </div>
          </div>

          <p className="text-center text-sm text-foreground/50">
            Já tem uma conta? <Link href="/login" className="text-primary font-bold hover:underline">Fazer Login</Link>
          </p>
        </GlassContainer>
      </motion.div>
    </div>
  );
}
