"use client";

import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { PawPrint, Plus, Settings, Users, Heart, ExternalLink, Edit2, Trash2, LayoutDashboard, LogOut, Loader2 } from "lucide-react";
import { GlassContainer } from "@/components/ui/GlassContainer";
import Link from "next/link";
import Image from "next/image";
import { AddPetModal } from "@/components/dashboard/AddPetModal";
import { getPets, deletePet } from "@/app/actions/pets";
import { AuthGuard } from "@/components/auth/AuthGuard";
import { supabase } from "@/lib/supabase";
import { useRouter } from "next/navigation";

export default function ShelterDashboard() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [pets, setPets] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [deletingId, setDeletingId] = useState<string | null>(null);
  const router = useRouter();

  // Shelter ID fixo (do seed) enquanto não temos auth completa baseada em User Profile
  const SHELTER_ID = "shelter_id_placeholder"; 

  const refreshPets = async () => {
    setLoading(true);
    const data = await getPets();
    setPets(data);
    setLoading(false);
  };

  const handleLogout = async () => {
    await supabase.auth.signOut();
    router.push("/login");
  };

  const handleDeletePet = async (id: string, name: string) => {
    if (confirm(`Tem certeza que deseja remover o pet ${name}?`)) {
      setDeletingId(id);
      const result = await deletePet(id);
      if (result.success) {
        refreshPets();
      } else {
        alert(result.error);
      }
      setDeletingId(null);
    }
  };

  useEffect(() => {
    let isMounted = true;
    getPets().then(data => {
      if (isMounted) {
        setPets(data);
        setLoading(false);
      }
    });
    return () => { isMounted = false; };
  }, []);

  return (
    <AuthGuard>
      <div className="min-h-screen bg-foreground/[0.02] flex">
        <AddPetModal 
          isOpen={isModalOpen} 
          onClose={() => {
            setIsModalOpen(false);
            refreshPets();
          }} 
          shelterId={pets[0]?.shelterId || SHELTER_ID} 
        />
        
        {/* Sidebar */}
        <aside className="hidden lg:flex w-64 bg-white border-r border-foreground/5 flex-col p-6 sticky top-0 h-screen">
          <div className="flex items-center gap-2 mb-10">
            <div className="bg-primary p-2 rounded-lg text-white">
              <PawPrint size={20} />
            </div>
            <span className="font-outfit font-bold text-xl">Adota <span className="text-primary">PET</span></span>
          </div>

          <nav className="flex-1 space-y-2">
            {[
              { id: 'dashboard', icon: <LayoutDashboard size={20} />, label: "Geral", active: true },
              { id: 'pets', icon: <PawPrint size={20} />, label: "Meus Pets", active: false },
              { id: 'donations', icon: <Heart size={20} />, label: "Doações", active: false },
              { id: 'candidatos', icon: <Users size={20} />, label: "Candidatos", active: false },
              { id: 'settings', icon: <Settings size={20} />, label: "Configurações", active: false },
            ].map((item) => (
              <button 
                key={item.id}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl font-bold transition-all ${
                  item.active ? 'bg-primary/10 text-primary' : 'text-foreground/50 hover:bg-foreground/5 hover:text-foreground'
                }`}
              >
                {item.icon} {item.label}
              </button>
            ))}
          </nav>

          <div className="mt-auto space-y-4">
            <div className="p-4 bg-secondary/10 rounded-2xl">
              <p className="text-xs font-bold text-secondary uppercase mb-1">Dica do Dia</p>
              <p className="text-xs text-secondary/70 leading-relaxed">Vídeos curtos aumentam em até 70% as chances de adoção!</p>
            </div>
            
            <button 
              onClick={handleLogout}
              className="w-full flex items-center gap-3 px-4 py-3 rounded-xl font-bold text-red-500 hover:bg-red-50 transition-all mt-4"
            >
              <LogOut size={20} /> Sair da Conta
            </button>
          </div>
        </aside>

        {/* Main Content */}
        <main className="flex-1 p-6 lg:p-12">
          <header className="flex justify-between items-center mb-10">
            <div>
              <h1 className="text-3xl font-outfit font-bold">Olá, Abrigo <span className="text-primary">Patas Felizes</span>! 👋</h1>
              <p className="text-foreground/50">Aqui está o resumo dos seus amigos esperando por um lar.</p>
            </div>
            <button 
              onClick={() => setIsModalOpen(true)}
              className="flex items-center gap-2 bg-primary text-white px-6 py-3 rounded-xl font-bold hover:scale-105 transition-all shadow-lg shadow-primary/20"
            >
              <Plus size={20} /> Cadastrar Novo Pet
            </button>
          </header>

          {/* Stats Grid */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12"
          >
            {[
              { label: "Pets Ativos", value: pets.length.toString(), color: "text-primary" },
              { label: "Adoções este Mês", value: "0", color: "text-secondary" },
              { label: "Candidatos", value: "0", color: "text-orange-500" },
              { label: "Doações (R$)", value: "0", color: "text-green-500" },
            ].map((stat, idx) => (
              <GlassContainer key={idx} className="p-6!">
                <span className="text-xs font-bold uppercase text-foreground/40">{stat.label}</span>
                <p className={`text-4xl font-outfit font-extrabold ${stat.color} mt-2`}>{stat.value}</p>
              </GlassContainer>
            ))}
          </motion.div>

          {/* Pet List Section */}
          <section>
            <div className="flex justify-between items-end mb-6">
              <h2 className="text-2xl font-outfit font-bold">Gerenciar Meus Animais</h2>
              <Link href="/search" className="text-primary text-sm font-bold flex items-center gap-1 hover:underline">
                Ver site público <ExternalLink size={14} />
              </Link>
            </div>

            <div className="bg-white rounded-3xl border border-foreground/5 overflow-hidden shadow-sm">
              <table className="w-full text-left">
                <thead className="bg-foreground/[0.02] border-b border-foreground/5">
                  <tr>
                    <th className="p-5 text-xs font-bold uppercase text-foreground/40">Pet</th>
                    <th className="p-5 text-xs font-bold uppercase text-foreground/40">Status</th>
                    <th className="p-5 text-xs font-bold uppercase text-foreground/40 text-right">Ações</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-foreground/5">
                  {loading ? (
                    Array(3).fill(0).map((_, idx) => (
                      <tr key={idx} className="animate-pulse">
                        <td colSpan={3} className="p-5 h-20 bg-foreground/[0.01]" />
                      </tr>
                    ))
                  ) : pets.length === 0 ? (
                    <tr>
                      <td colSpan={3} className="p-10 text-center text-foreground/30">Nenhum animal cadastrado ainda.</td>
                    </tr>
                  ) : pets.map((pet) => (
                    <tr key={pet.id} className="hover:bg-foreground/[0.01] transition-colors">
                      <td className="p-5">
                        <div className="flex items-center gap-4">
                          <div className="relative w-12 h-12 rounded-xl overflow-hidden shrink-0">
                            <Image 
                              src={pet.images[0]?.url || "https://images.unsplash.com/photo-1543466835-00a7907e9de1?q=80&w=400"} 
                              alt={pet.name} fill className="object-cover" 
                            />
                          </div>
                          <div>
                            <p className="font-bold">{pet.name}</p>
                            <p className="text-xs text-foreground/50 capitalize">{pet.species === 'DOG' ? 'Cachorro' : 'Gato'}</p>
                          </div>
                        </div>
                      </td>
                      <td className="p-5">
                        <span className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider ${
                          pet.status === 'AVAILABLE' ? 'bg-green-100 text-green-600' : 'bg-orange-100 text-orange-600'
                        }`}>
                          {pet.status === 'AVAILABLE' ? 'Disponível' : 'Em Análise'}
                        </span>
                      </td>
                      <td className="p-5 text-right">
                        <div className="flex justify-end gap-2">
                          <button className="p-2 hover:bg-primary/10 text-primary rounded-lg transition-colors" title="Editar">
                            <Edit2 size={18} />
                          </button>
                          <button 
                            onClick={() => handleDeletePet(pet.id, pet.name)}
                            disabled={deletingId === pet.id}
                            className="p-2 hover:bg-red-500/10 text-red-500 rounded-lg transition-colors disabled:opacity-50" 
                            title="Excluir"
                          >
                            {deletingId === pet.id ? <Loader2 size={18} className="animate-spin" /> : <Trash2 size={18} />}
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        </main>
      </div>
    </AuthGuard>
  );
}
