"use client";

import React, { useState, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Upload, CheckCircle2, Camera } from "lucide-react";
import { createPet } from "@/app/actions/pets";
import Image from "next/image";

export function AddPetModal({ isOpen, onClose, shelterId }: { isOpen: boolean, onClose: () => void, shelterId: string }) {
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setImagePreview(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    
    const formData = new FormData(e.currentTarget);
    formData.append("shelterId", shelterId);
    
    // Adicionamos informações de saúde mockadas por enquanto se não houverem campos
    if (!formData.has("health")) {
      formData.append("health", "Vacinado");
      formData.append("health", "Castrado");
    }

    const result = await createPet(formData);
    
    setLoading(false);
    if (result.success) {
      setSuccess(true);
      setTimeout(() => {
        setSuccess(false);
        setImagePreview(null);
        onClose();
      }, 2000);
    } else {
      alert("Erro ao cadastrar: " + result.error);
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-6">
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 bg-black/40 backdrop-blur-sm"
            onClick={onClose}
          />
          
          <motion.div 
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            className="w-full max-w-2xl bg-white rounded-3xl overflow-hidden relative z-10 shadow-2xl"
          >
            {success ? (
              <div className="p-12 text-center h-[500px] flex flex-col items-center justify-center">
                <motion.div 
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  className="w-20 h-20 bg-green-100 text-green-500 rounded-full flex items-center justify-center mb-6"
                >
                  <CheckCircle2 size={48} />
                </motion.div>
                <h2 className="text-3xl font-outfit font-bold mb-2">Pet Cadastrado!</h2>
                <p className="text-foreground/50">O perfil do seu novo amigo já está no ar.</p>
              </div>
            ) : (
              <>
                <div className="p-6 border-b border-foreground/5 flex justify-between items-center">
                  <h2 className="text-2xl font-outfit font-bold text-primary">Cadastrar Novo Pet</h2>
                  <button onClick={onClose} className="p-2 hover:bg-foreground/5 rounded-full transition-colors" title="Fechar">
                    <X size={24} />
                  </button>
                </div>

                <form onSubmit={handleSubmit} className="p-8 space-y-6 max-h-[70vh] overflow-y-auto">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    {/* Media Upload */}
                    <div className="space-y-4">
                      <label className="text-sm font-bold text-foreground/60 uppercase">Foto do Pet</label>
                      <div 
                        onClick={() => fileInputRef.current?.click()}
                        className="relative aspect-square rounded-3xl border-2 border-dashed border-primary/20 bg-primary/5 flex flex-col items-center justify-center overflow-hidden cursor-pointer hover:bg-primary/10 transition-all"
                      >
                        {imagePreview ? (
                          <Image src={imagePreview} alt="Preview" fill className="object-cover" />
                        ) : (
                          <>
                            <Camera size={40} className="text-primary/40 mb-2" />
                            <p className="text-xs font-bold text-primary/60">Clique para enviar</p>
                          </>
                        )}
                        <input 
                          type="file" 
                          name="images" 
                          ref={fileInputRef}
                          onChange={handleImageChange}
                          accept="image/*"
                          className="hidden" 
                        />
                      </div>
                    </div>

                    <div className="space-y-6">
                      <div className="space-y-2">
                        <label className="text-sm font-bold text-foreground/60 uppercase">Nome</label>
                        <input name="name" required className="w-full border border-foreground/10 p-3 rounded-xl outline-none" placeholder="Ex: Rex" />
                      </div>
                      
                      <div className="space-y-2">
                        <label className="text-sm font-bold text-foreground/60 uppercase">Espécie</label>
                        <select name="species" className="w-full border border-foreground/10 p-3 rounded-xl outline-none" title="Espécie">
                          <option value="DOG">Cachorro</option>
                          <option value="CAT">Gato</option>
                        </select>
                      </div>

                      <div className="space-y-2">
                        <label className="text-sm font-bold text-foreground/60 uppercase">Raça</label>
                        <input name="breed" required className="w-full border border-foreground/10 p-3 rounded-xl outline-none" placeholder="Ex: SRD" />
                      </div>
                    </div>
                  </div>

                  <div className="grid grid-cols-3 gap-4 font-outfit">
                    <div className="space-y-2">
                      <label className="text-sm font-bold text-foreground/60 uppercase">Idade</label>
                      <input name="age" required className="w-full border border-foreground/10 p-3 rounded-xl outline-none" placeholder="2 anos" />
                    </div>
                    <div className="space-y-2">
                      <label className="text-sm font-bold text-foreground/60 uppercase">Gênero</label>
                      <select name="gender" className="w-full border border-foreground/10 p-3 rounded-xl outline-none" title="Gênero">
                        <option>Macho</option>
                        <option>Fêmea</option>
                      </select>
                    </div>
                    <div className="space-y-2">
                      <label className="text-sm font-bold text-foreground/60 uppercase">Porte</label>
                      <select name="size" className="w-full border border-foreground/10 p-3 rounded-xl outline-none" title="Porte">
                        <option>Pequeno</option>
                        <option>Médio</option>
                        <option>Grande</option>
                      </select>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label className="text-sm font-bold text-foreground/60 uppercase">História</label>
                    <textarea 
                      name="story" required rows={3}
                      className="w-full border border-foreground/10 p-3 rounded-xl outline-none"
                      placeholder="Conte um pouco sobre o animal..."
                    />
                  </div>

                  <button 
                    type="submit"
                    disabled={loading}
                    className="w-full py-4 bg-primary text-white rounded-2xl font-bold text-xl shadow-xl shadow-primary/20 hover:scale-[1.02] transition-all disabled:opacity-50"
                  >
                    {loading ? "Cadastrando..." : "Finalizar Cadastro"}
                  </button>
                </form>
              </>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
