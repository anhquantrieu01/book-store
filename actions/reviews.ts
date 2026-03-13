"use server";

import { prisma } from "@/lib/prisma";
import { auth } from "@/auth";
import { revalidatePath } from "next/cache";

export async function createReview(formData: FormData) {
  const session = await auth();
  const userId = session?.user?.id;

  if (!userId) {
    throw new Error("Unauthorized");
  }

  const rating = Number(formData.get("rating"));
  const comment = formData.get("comment") as string;
  const bookId = formData.get("bookId") as string;
  const slug = formData.get("slug") as string;

  await prisma.review.create({
    data: {
      rating,
      comment,
      userId,
      bookId,
    },
  });

  revalidatePath(`/books/${slug}`);
}

export async function updateReview(formData: FormData) {
  const session = await auth();
  const userId = session?.user?.id;

  if (!userId) throw new Error("Unauthorized");

  const rating = Number(formData.get("rating"));
  const comment = formData.get("comment") as string;
  const reviewId = formData.get("reviewId") as string;
  const slug = formData.get("slug") as string;

  await prisma.review.update({
    where: {
      id: reviewId,
    },
    data: {
      rating,
      comment,
    },
  });

  revalidatePath(`/books/${slug}`);
}

export async function deleteReview(formData: FormData) {
  const session = await auth();
  const userId = session?.user?.id;

  if (!userId) {
    throw new Error("Unauthorized");
  }

  const reviewId = formData.get("id") as string;
  const slug = formData.get("slug") as string;

  const review = await prisma.review.findUnique({
    where: { id: reviewId },
  });

  if (!review || review.userId !== userId) {
    throw new Error("Forbidden");
  }

  await prisma.review.delete({
    where: { id: reviewId },
  });

  revalidatePath(`/books/${slug}`);
}
