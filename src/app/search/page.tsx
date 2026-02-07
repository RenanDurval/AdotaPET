"use client";

import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Search, Filter, PawPrint, ChevronDown } from "lucide-react";
import { PetCard } from "@/components/PetCard";
import { GlassContainer } from "@/components/ui/GlassContainer";
import { getPets } from "@/app/actions/pets";

export default function SearchPage() {
  const [activeSpecies, setActiveSpecies] = useState<'all' | 'dog' | 'cat'>('all');
  const [pets, setPets] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchPets = async () => {
      setLoading(true);
      const data = await getPets(activeSpecies === 'all' ? undefined : { species: activeSpecies.toUpperCase() });
      setPets(data);
      setLoading(false);
    };
    fetchPets();
  }, [activeSpecies]);

  return (
    <div className="min-h-screen pt-24 pb-12 px-6">
      <div className="max-w-7xl mx-auto">
        
        {/* Search Header */}
        <section className="mb-12">
          <motion.h1 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="text-4xl font-outfit font-extrabold mb-4"
          >
            Encontre seu novo <span className="text-primary text-glow">melhor amigo</span>
          </motion.h1>
          
          <div className="flex flex-col lg:flex-row gap-4">
            <div className="flex-1 relative">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-foreground/30" />
              <input 
                type="text" 
                placeholder="Busque por raça, cidade ou nome..."
                className="w-full pl-12 pr-4 py-4 bg-white rounded-2xl border border-foreground/5 shadow-sm focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all font-medium"
              />
            </div>
            
            <div className="flex gap-4">
              <button className="flex items-center gap-2 px-6 py-4 bg-white rounded-2xl border border-foreground/5 shadow-sm font-bold text-foreground/60 hover:text-primary transition-all">
                <Filter size={20} /> Filtros
              </button>
              <div className="relative group">
                <button className="flex items-center gap-2 px-6 py-4 bg-primary text-white rounded-2xl shadow-lg shadow-primary/20 font-bold hover:scale-105 transition-all">
                  Localização <ChevronDown size={20} />
                </button>
              </div>
            </div>
          </div>
        </section>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          
          {/* Filters Sidebar */}
          <aside className="space-y-8">
            <GlassContainer className="p-6!">
              <h3 className="text-lg font-outfit font-bold mb-6">Categorias</h3>
              <div className="space-y-2">
                {[
                  { id: 'all', label: 'Todos', icon: <PawPrint size={18} /> },
                  { id: 'dog', label: 'Cães', icon: '🐶' },
                  { id: 'cat', label: 'Gatos', icon: '🐱' },
                ].map((cat) => (
                  <button
                    key={cat.id}
                    onClick={() => setActiveSpecies(cat.id as any)}
                    className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl font-bold transition-all ${
                      activeSpecies === cat.id 
                      ? 'bg-primary text-white shadow-lg shadow-primary/20' 
                      : 'text-foreground/50 hover:bg-foreground/5 hover:text-foreground'
                    }`}
                  >
                    {cat.icon} {cat.label}
                  </button>
                ))}
              </div>
            </GlassContainer>

            <GlassContainer className="p-6!">
              <h3 className="text-lg font-outfit font-bold mb-6">Sugestões</h3>
              <div className="space-y-4">
                <div className="p-4 bg-secondary/10 rounded-2xl">
                  <p className="text-xs font-bold text-secondary uppercase mb-1">Dica</p>
                  <p className="text-xs text-secondary/70 leading-relaxed font-medium">Animais idosos costumam ser mais tranquilos e já estão educados!</p>
                </div>
              </div>
            </GlassContainer>
          </aside>

          {/* Results Grid */}
          <div className="lg:col-span-3">
            <div className="flex justify-between items-center mb-8">
              <p className="font-bold text-foreground/40">Mostrando {pets.length} resultados</p>
              <div className="flex items-center gap-2">
                <span className="text-sm font-bold text-foreground/40 text-glow">Ordenar por:</span>
                <select className="bg-transparent font-bold text-sm focus:outline-none cursor-pointer">
                  <option>Mais recentes</option>
                  <option>Mais antigos</option>
                </select>
              </div>
            </div>

            {loading ? (
              <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
                {[1, 2, 3, 4, 5, 6].map((i) => (
                  <div key={i} className="aspect-[3/4] bg-foreground/5 rounded-3xl animate-pulse" />
                ))}
              </div>
            ) : pets.length === 0 ? (
              <div className="text-center py-20">
                <p className="text-2xl font-outfit font-bold text-foreground/20">Nenhum pet encontrado com os filtros selecionados.</p>
              </div>
            ) : (
              <motion.div 
                layout
                className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6"
              >
                {pets.map((pet) => (
                  <PetCard 
                    key={pet.id} 
                    id={pet.id}
                    name={pet.name}
                    age={pet.age}
                    location={pet.shelter.location}
                    species={pet.species.toLowerCase()}
                    image={pet.images[0]?.url || "https://images.unsplash.com/photo-1543466835-00a7907e9de1?q=80&w=800"}
                  />
                ))}
              </motion.div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
