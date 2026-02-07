"use server";

import prisma from "@/lib/prisma";
import { revalidatePath } from "next/cache";
import { supabase } from "@/lib/supabase";

export async function createPet(formData: FormData) {
  const name = formData.get("name") as string;
  const species = formData.get("species") as "DOG" | "CAT";
  const breed = formData.get("breed") as string;
  const age = formData.get("age") as string;
  const size = formData.get("size") as string;
  const gender = formData.get("gender") as string;
  const story = formData.get("story") as string;
  const shelterId = formData.get("shelterId") as string;
  const imageFiles = formData.getAll("images") as File[];
  const healthItems = (formData.getAll("health") as string[]).filter(Boolean);

  try {
    const imageUrls: string[] = [];

    // Lógica de upload para o Supabase Storage
    for (const file of imageFiles) {
      if (file && file.size > 0) {
        const fileName = `${Date.now()}-${file.name.replace(/\s+/g, '-')}`;
        const { data, error } = await supabase.storage
          .from("pet-images")
          .upload(fileName, file);

        if (error) throw error;

        const { data: { publicUrl } } = supabase.storage
          .from("pet-images")
          .getPublicUrl(data.path);
        
        imageUrls.push(publicUrl);
      }
    }

    // Fallback image if none uploaded
    if (imageUrls.length === 0) {
      imageUrls.push("https://images.unsplash.com/photo-1543466835-00a7907e9de1?q=80&w=800");
    }

    const pet = await prisma.pet.create({
      data: {
        name,
        species,
        breed,
        age,
        size,
        gender,
        story,
        shelterId,
        images: {
          create: imageUrls.map(url => ({ url }))
        },
        healthInfo: {
          create: healthItems.map(content => ({ content }))
        }
      },
    });

    revalidatePath("/dashboard/shelter");
    revalidatePath("/search");
    revalidatePath("/");
    return { success: true, pet };
  } catch (error: any) {
    console.error("Erro ao criar pet:", error);
    return { success: false, error: error.message || "Falha ao cadastrar o animal." };
  }
}

export async function getPets(filters?: any) {
  try {
    const pets = await prisma.pet.findMany({
      where: filters,
      include: {
        images: true,
        healthInfo: true,
        shelter: true
      },
      orderBy: {
        createdAt: 'desc'
      }
    });
    return pets;
  } catch (error) {
    console.error("Erro ao buscar pets:", error);
    return [];
  }
}

export async function getPetById(id: string) {
  try {
    const pet = await prisma.pet.findFirst({
      where: { id },
      include: {
        images: true,
        healthInfo: true,
        shelter: true
      }
    });
    return pet;
  } catch (error) {
    console.error("Erro ao buscar pet:", error);
    return null;
  }
}

export async function deletePet(id: string) {
  try {
    await prisma.pet.delete({
      where: { id }
    });
    revalidatePath("/dashboard/shelter");
    revalidatePath("/search");
    revalidatePath("/");
    return { success: true };
  } catch (error) {
    console.error("Erro ao deletar pet:", error);
    return { success: false, error: "Falha ao excluir o animal." };
  }
}
