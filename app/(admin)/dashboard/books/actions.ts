"use server";

import { generateUniqueSlug } from "@/lib/generateSlug";
import { prisma } from "@/lib/prisma";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";

export async function createBook(formData: FormData) {
  const title = formData.get("title") as string;
  
  const price = Number(formData.get("price"));
  const salePrice = Number(formData.get("salePrice"));
  const stock = Number(formData.get("stock"));
  const description = formData.get("description") as string;
  const authorId = formData.get("authorId") as string;
  const categoryId = formData.get("categoryId") as string;
  const slug = await generateUniqueSlug(title, "book");
  await prisma.book.create({
    data: {
      title,
      slug,
      price,
      salePrice,
      stock,
      authorId,
      categoryId,
      description
    },
  });

  revalidatePath("/dashboard/books");
  revalidatePath("/");
  redirect("/dashboard/books");
}

export async function updateBook(formData: FormData) {
  const id = formData.get("id") as string;

  const title = formData.get("title") as string;
  const price = Number(formData.get("price"));
  const salePrice = Number(formData.get("salePrice"));
  const stock = Number(formData.get("stock"));
  const description = formData.get("description") as string;
  const authorId = formData.get("authorId") as string;
  const categoryId = formData.get("categoryId") as string;

  if (!id || !title) return;

  const book = await prisma.book.findUnique({
    where: { id },
  });

  let slug = book?.slug;

  if (book?.title !== title) {
    slug = await generateUniqueSlug(title, "book");
  }

  await prisma.book.update({
    where: { id },
    data: {
      title,
      slug,
      price,
      salePrice,
      stock,
      authorId,
      categoryId,
      description
    },
  });

  revalidatePath("/dashboard/books");
  revalidatePath("/");
  redirect("/dashboard/books");
}

export async function deleteBook(formData: FormData) {
  const id = formData.get("id") as string;

  await prisma.book.delete({
    where: { id },
  });

  revalidatePath("/dashboard/books");
  revalidatePath("/");
}
