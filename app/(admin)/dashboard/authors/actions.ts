"use server";

import { generateUniqueSlug } from "@/lib/generateSlug";
import { prisma } from "@/lib/prisma";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";

export async function createAuthor(formData: FormData) {
  const name = formData.get("name") as string;
  const bio = formData.get("bio") as string;

  if (!name) return;
  const slug = await generateUniqueSlug(name, "author");
  await prisma.author.create({
    data: {
      name,
      bio,
      slug,
    },
  });

  revalidatePath("/dashboard/authors");
  redirect("/dashboard/authors");
}

export async function updateAuthor(formData: FormData) {
  const id = formData.get("id") as string;
  const name = formData.get("name") as string;
  const bio = formData.get("bio") as string;
  const author = await prisma.author.findUnique({
    where: { id },
  });

  let slug = author?.slug;

  if (author?.name !== name) {
    slug = await generateUniqueSlug(name, "author");
  }

  await prisma.author.update({
    where: { id },
    data: {
      name,
      bio,
      slug,
    },
  });

  revalidatePath("/dashboard/authors");
  redirect("/dashboard/authors");
}

export async function deleteAuthor(formData: FormData) {
  const id = formData.get("id") as string;

  await prisma.author.delete({
    where: { id },
  });

  revalidatePath("/dashboard/authors");
}
