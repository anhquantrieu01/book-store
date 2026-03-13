"use server";

import { auth } from "@/auth";
import { prisma } from "@/lib/prisma";
import { revalidatePath } from "next/cache";
export async function updateCartItem(id: string, quantity: number) {

  if (quantity <= 0) {
    await prisma.cartItem.delete({
      where: { id },
    });
  } else {
    await prisma.cartItem.update({
      where: { id },
      data: { quantity },
    });
  }

  revalidatePath("/cart");
}

export async function removeCartItem(id: string) {
  await prisma.cartItem.delete({
    where: { id },
  });

  revalidatePath("/cart");
}

export async function addToCart(bookId: string) {

  const session = await auth();

  if (!session?.user?.id) {
    throw new Error("Unauthorized");
  }

  const userId = session.user.id;

  // tìm cart
  let cart = await prisma.cart.findUnique({
    where: { userId },
  });

  // nếu chưa có cart → tạo
  if (!cart) {
    cart = await prisma.cart.create({
      data: {
        userId,
      },
    });
  }

  const existingItem = await prisma.cartItem.findUnique({
    where: {
      cartId_bookId: {
        cartId: cart.id,
        bookId,
      },
    },
  });

  if (existingItem) {
    await prisma.cartItem.update({
      where: { id: existingItem.id },
      data: {
        quantity: existingItem.quantity + 1,
      },
    });
  } else {
    await prisma.cartItem.create({
      data: {
        cartId: cart.id,
        bookId,
        quantity: 1,
      },
    });
  }

  revalidatePath("/cart");
}