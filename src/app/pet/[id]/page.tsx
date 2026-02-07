import React from "react";
import { Heart, MapPin, Calendar, ArrowLeft, Share2, Info, MessageCircle, PawPrint } from "lucide-react";
import { GlassContainer } from "@/components/ui/GlassContainer";
import Link from "next/link";
import Image from "next/image";
import { getPetById } from "@/app/actions/pets";
import { notFound } from "next/navigation";

export default async function PetDetailsPage({ params }: { params: { id: string } }) {
  const { id } = await params;
  const pet = await getPetById(id);

  if (!pet) {
    notFound();
  }

  const primaryImage = pet.images[0]?.url || "https://images.unsplash.com/photo-1543466835-00a7907e9de1?q=80&w=1200";

  return (
    <div className="min-h-screen pt-24 pb-12 px-6">
      <div className="max-w-7xl mx-auto">
        
        {/* Header Actions */}
        <div className="flex justify-between items-center mb-8">
          <Link href="/search" className="flex items-center gap-2 text-primary font-bold hover:underline">
            <ArrowLeft size={20} /> Voltar para busca
          </Link>
          <div className="flex gap-4">
            <button 
              className="p-3 bg-white/50 backdrop-blur-md rounded-full shadow-sm hover:scale-110 transition-all text-foreground/70"
              title="Compartilhar perfil"
            >
              <Share2 size={20} />
            </button>
            <button 
              className="p-3 bg-white/50 backdrop-blur-md rounded-full shadow-sm hover:scale-110 transition-all text-red-500"
              title="Adicionar aos favoritos"
            >
              <Heart size={20} />
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          
          {/* Pet Gallery */}
          <div className="space-y-4">
            <div className="relative h-[500px] w-full rounded-3xl overflow-hidden shadow-2xl">
              <Image 
                src={primaryImage} 
                alt={pet.name}
                fill
                className="object-cover"
              />
            </div>
            <div className="grid grid-cols-3 gap-4">
              {pet.images.map((img: any, idx: number) => (
                <div key={img.id || idx} className="relative h-32 rounded-2xl overflow-hidden cursor-pointer hover:opacity-80 transition-opacity">
                  <Image src={img.url} alt={`${pet.name} ${idx}`} fill className="object-cover" />
                </div>
              ))}
            </div>
          </div>

          {/* Pet Info */}
          <div className="space-y-8">
            <div>
              <div className="flex gap-2 mb-4">
                <span className="px-3 py-1 bg-primary/10 text-primary rounded-full text-xs font-bold uppercase">{pet.breed}</span>
                <span className="px-3 py-1 bg-secondary/10 text-secondary rounded-full text-xs font-bold uppercase">{pet.size}</span>
              </div>
              <h1 className="text-5xl font-outfit font-extrabold mb-2">{pet.name}</h1>
              <div className="flex items-center gap-4 text-foreground/50">
                <div className="flex items-center gap-1">
                  <MapPin size={18} /> <span>{pet.shelter.location}</span>
                </div>
                <div className="flex items-center gap-1">
                  <Calendar size={18} /> <span>{pet.age}</span>
                </div>
              </div>
            </div>

            <GlassContainer className="grid grid-cols-3 divide-x divide-foreground/10 text-center p-4!">
              <div>
                <span className="block text-xs uppercase text-foreground/40 font-bold mb-1">Gênero</span>
                <span className="font-bold">{pet.gender}</span>
              </div>
              <div>
                <span className="block text-xs uppercase text-foreground/40 font-bold mb-1">Idade</span>
                <span className="font-bold">{pet.age}</span>
              </div>
              <div>
                <span className="block text-xs uppercase text-foreground/40 font-bold mb-1">Espécie</span>
                <span className="font-bold capitalize">{pet.species === 'DOG' ? 'Cachorro' : 'Gato'}</span>
              </div>
            </GlassContainer>

            <div className="space-y-4">
              <h2 className="text-2xl font-outfit font-bold flex items-center gap-2">
                <Info size={24} className="text-primary" /> História do {pet.name}
              </h2>
              <p className="text-foreground/70 leading-relaxed text-lg italic">
                &quot;{pet.story}&quot;
              </p>
            </div>

            <div className="space-y-4">
              <h2 className="text-2xl font-outfit font-bold">Saúde e Bem-estar</h2>
              <div className="flex flex-wrap gap-3">
                {pet.healthInfo.map((item: any, idx: number) => (
                  <div key={item.id || idx} className="px-4 py-2 bg-green-500/10 text-green-600 rounded-xl flex items-center gap-2 font-bold">
                    <PawPrint size={18} /> {item.content}
                  </div>
                ))}
              </div>
            </div>

            <GlassContainer className="flex justify-between items-center p-6! border-primary/20 bg-primary/5">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-primary rounded-full flex items-center justify-center text-white">
                  <PawPrint size={24} />
                </div>
                <div>
                  <h4 className="font-bold">{pet.shelter.name}</h4>
                  <p className="text-xs text-foreground/50">{pet.shelter.location}</p>
                </div>
              </div>
              <a 
                href={`https://wa.me/${pet.shelter.contact.replace(/\D/g, '')}?text=Olá,%20tenho%20interesse%20no%20pet%20${pet.name}!`}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-primary text-white p-3 rounded-full hover:scale-110 transition-all flex items-center justify-center"
                title="Conversar com o abrigo"
              >
                <MessageCircle size={24} />
              </a>
            </GlassContainer>

            <a 
              href={`https://wa.me/${pet.shelter.contact.replace(/\D/g, '')}?text=Olá,%20tenho%20interesse%20no%20pet%20${pet.name}!`}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full inline-block text-center py-5 bg-primary text-white rounded-2xl font-bold text-xl shadow-2xl shadow-primary/20 hover:scale-105 transition-all"
            >
              Quero Adotar o {pet.name}
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
