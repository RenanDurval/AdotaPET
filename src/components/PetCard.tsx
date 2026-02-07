"use client";

import Image from 'next/image';
import { motion } from 'framer-motion';
import { Heart, MapPin, Calendar } from 'lucide-react';
import { GlassContainer } from './ui/GlassContainer';
import Link from 'next/link';

interface PetCardProps {
  id: string;
  name: string;
  age: string;
  location: string;
  image: string;
  species: 'dog' | 'cat';
}

export const PetCard: React.FC<PetCardProps> = ({ id, name, age, location, image }) => {
  return (
    <motion.div
      whileHover={{ y: -10 }}
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.3 }}
    >
      <Link href={`/pet/${id}`}>
        <GlassContainer className="overflow-hidden group cursor-pointer relative p-0 h-full">
        <div className="relative h-64 w-full overflow-hidden">
          <Image 
            src={image} 
            alt={name} 
            fill
            className="object-cover transition-transform duration-500 group-hover:scale-110"
          />
          <div className="absolute top-4 right-4 p-2 bg-white/20 backdrop-blur-md rounded-full shadow-lg hover:bg-white/40 transition-colors">
            <Heart size={20} className="text-white hover:text-red-500 transition-colors" />
          </div>
        </div>
        
        <div className="p-5">
          <div className="flex justify-between items-center mb-2">
            <h3 className="text-2xl font-outfit font-bold text-primary">{name}</h3>
            <span className="px-3 py-1 bg-secondary/20 text-secondary rounded-full text-xs font-bold uppercase tracking-wider">
              Disponível
            </span>
          </div>
          
          <div className="flex flex-col gap-2 text-foreground/70 text-sm">
            <div className="flex items-center gap-2">
              <Calendar size={16} />
              <span>{age}</span>
            </div>
            <div className="flex items-center gap-2">
              <MapPin size={16} />
              <span>{location}</span>
            </div>
          </div>
          
          <button className="w-full mt-6 py-3 bg-primary text-white rounded-xl font-bold shadow-lg shadow-primary/20 hover:shadow-primary/40 transition-all">
            Conhecer {name}
          </button>
        </div>
      </GlassContainer>
      </Link>
    </motion.div>
  );
};
