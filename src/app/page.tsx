"use client";

import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Search, PawPrint, Heart, Info, Menu, X, MapPin } from "lucide-react";
import { PetCard } from "@/components/PetCard";
import { GlassContainer } from "@/components/ui/GlassContainer";
import Link from "next/link";
import { getPets } from "@/app/actions/pets";

export default function Home() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [featuredPets, setFeaturedPets] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchFeatured = async () => {
      const data = await getPets();
      // Pegamos os 4 primeiros para a seção de destaque
      setFeaturedPets(data.slice(0, 4));
      setLoading(false);
    };
    fetchFeatured();
  }, []);

  return (
    <div className="relative min-h-screen">
      {/* Background Decor */}
      <div className="fixed top-0 left-0 w-full h-full -z-10 overflow-hidden pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-primary/10 blur-[100px] rounded-full" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-secondary/10 blur-[100px] rounded-full" />
      </div>

      {/* Navbar */}
      <nav className="fixed top-0 w-full z-50 px-6 py-4">
        <GlassContainer className="max-w-7xl mx-auto flex justify-between items-center py-3 px-8 rounded-full!">
          <div className="flex items-center gap-2">
            <div className="bg-primary p-2 rounded-lg text-white">
              <PawPrint size={24} />
            </div>
            <span className="text-2xl font-outfit font-bold tracking-tight">
              Adota <span className="text-primary">PET</span>
            </span>
          </div>

          <div className="hidden md:flex items-center gap-8 font-medium">
            <Link href="/" className="hover:text-primary transition-colors font-bold">Início</Link>
            <Link href="/search" className="hover:text-primary transition-colors">Adotar</Link>
            <Link href="/dashboard/shelter" className="hover:text-primary transition-colors">Painel Abrigo</Link>
            <Link href="/donate" className="hover:text-primary transition-colors">Doações</Link>
          </div>

          <div className="hidden md:flex items-center gap-4">
            <Link href="/login" className="px-6 py-2 border-2 border-primary text-primary rounded-full font-bold hover:bg-primary hover:text-white transition-all">
              Entrar
            </Link>
            <Link href="/register" className="bg-primary text-white px-6 py-2 rounded-full font-bold shadow-lg shadow-primary/20 hover:scale-105 transition-all">
              Cadastrar Abrigo
            </Link>
          </div>

          <button 
            className="md:hidden text-foreground"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </GlassContainer>
      </nav>

      {/* Hero Section */}
      <section className="pt-48 pb-16 px-6">
        <div className="max-w-7xl mx-auto text-center">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-5xl md:text-7xl font-outfit font-extrabold mb-6 leading-tight"
          >
            Encontre seu <span className="text-primary underline decoration-accent/30 underline-offset-8">melhor amigo</span> hoje mesmo
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-lg md:text-xl text-foreground/60 max-w-2xl mx-auto mb-12"
          >
            Milhares de animais em abrigos estão esperando por um lar cheio de amor. Faça parte dessa história e mude uma vida.
          </motion.p>

          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2 }}
            className="max-w-3xl mx-auto"
          >
            <GlassContainer className="flex flex-col md:flex-row gap-4 p-4 rounded-2xl! md:rounded-full! shadow-2xl">
              <div className="flex-1 flex items-center gap-3 px-4 py-2 border-b md:border-b-0 md:border-r border-foreground/10">
                <Search className="text-primary" size={20} />
                <input 
                  type="text" 
                  placeholder="Ex: Labrador, Gato Cinza..." 
                  className="bg-transparent border-none outline-none w-full font-medium"
                />
              </div>
              <div className="flex-1 flex items-center gap-3 px-4 py-2 border-b md:border-b-0 md:border-r border-foreground/10 pointer-events-none opacity-50">
                <MapPin className="text-secondary" size={20} />
                <span className="font-medium text-inherit">Localização Automática</span>
              </div>
              <Link href="/search" className="bg-primary text-white px-8 py-3 rounded-xl md:rounded-full font-bold shadow-lg shadow-primary/20 hover:scale-105 transition-all text-center">
                Buscar Pets
              </Link>
            </GlassContainer>
          </motion.div>
        </div>
      </section>

      {/* Featured Pets */}
      <section className="py-24 px-6 bg-foreground/[0.02]">
        <div className="max-w-7xl mx-auto">
          <div className="flex justify-between items-end mb-12">
            <div>
              <h2 className="text-3xl md:text-4xl font-outfit font-bold mb-2">Pets para Adotar</h2>
              <p className="text-foreground/60">Amigos esperando por você pertinho daí.</p>
            </div>
            <Link href="/search" className="text-primary font-bold hover:underline flex items-center gap-2 bg-white/50 px-4 py-2 rounded-full border border-primary/20">
              Ver Todos <PawPrint size={18} />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {loading ? (
              Array(4).fill(0).map((_, i) => (
                <div key={i} className="aspect-[3/4] bg-foreground/5 rounded-3xl animate-pulse" />
              ))
            ) : featuredPets.map((pet) => (
              <PetCard 
                key={pet.id} 
                id={pet.id}
                name={pet.name}
                age={pet.age}
                location={pet.shelter.location}
                species={pet.species.toLowerCase()}
                image={pet.images[0]?.url || "https://images.unsplash.com/photo-1543466835-00a7907e9de1?q=80&w=400"}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Impact Stats */}
      <section className="py-24 px-6">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            { 
              icon: <Heart className="text-red-500" size={32} />, 
              title: "+5.000 Adoções", 
              desc: "Vidas transformadas através da nossa rede." 
            },
            { 
              icon: <PawPrint className="text-primary" size={32} />, 
              title: "200+ Abrigos", 
              desc: "Parceiros cadastrados em todo o Brasil." 
            },
            { 
              icon: <Info className="text-secondary" size={32} />, 
              title: "Adoção Segura", 
              desc: "Verificamos cada abrigo para sua segurança." 
            },
          ].map((item, idx) => (
            <GlassContainer key={idx} className="text-center flex flex-col items-center p-12!">
              <div className="w-16 h-16 bg-white shadow-sm rounded-full flex items-center justify-center mb-6 border border-foreground/5">
                {item.icon}
              </div>
              <h3 className="text-xl font-bold mb-2">{item.title}</h3>
              <p className="text-foreground/60">{item.desc}</p>
            </GlassContainer>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 px-6 border-t border-foreground/5 bg-background">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8 text-center md:text-left">
          <div>
            <div className="flex items-center gap-2 mb-4 justify-center md:justify-start">
              <div className="bg-primary p-2 rounded-lg text-white">
                <PawPrint size={20} />
              </div>
              <span className="text-xl font-outfit font-bold tracking-tight">
                Adota <span className="text-primary">PET</span>
              </span>
            </div>
            <p className="text-foreground/50 text-sm max-w-xs">
              Conectando corações e transformando vidas através da adoção responsável de animais.
            </p>
          </div>
          
          <div className="flex gap-8 text-sm font-medium">
            <Link href="/" className="hover:text-primary transition-colors">Início</Link>
            <Link href="/search" className="hover:text-primary transition-colors">Adotar</Link>
            <Link href="/donate" className="hover:text-primary transition-colors">Doar</Link>
          </div>

          <div className="text-foreground/30 text-xs">
            © 2026 Adota PET. Desenvolvido com carinho.
          </div>
        </div>
      </footer>
    </div>
  );
}
