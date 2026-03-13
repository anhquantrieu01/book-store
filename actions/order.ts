"use server";

import { prisma } from "@/lib/prisma";
import { auth } from "@/auth";
import { redirect } from "next/navigation";

export async function placeOrder(formData: FormData) {

  const session = await auth();

  if (!session?.user?.id) {
    throw new Error("Unauthorized");
  }

  const userId = session.user.id;

  const addressId = formData.get("addressId") as string;

  if (!addressId) {
    throw new Error("Vui lòng chọn địa chỉ");
  }

  // Lấy cart
  const cart = await prisma.cart.findUnique({
    where: { userId },
    include: {
      items: {
        include: {
          book: true,
        },
      },
    },
  });

  if (!cart || cart.items.length === 0) {
    throw new Error("Cart trống");
  }

  // Tính lại total
  const total = cart.items.reduce((sum, item) => {
    const price = item.book.salePrice ?? item.book.price;
    return sum + price * item.quantity;
  }, 0);

  // Transaction
  const order = await prisma.$transaction(async (tx) => {

    const newOrder = await tx.order.create({
      data: {
        userId,
        addressId,
        totalPrice: total,
        status: "PENDING",
      },
    });

    // Tạo order items
    for (const item of cart.items) {

      const price = item.book.salePrice ?? item.book.price;

      await tx.orderItem.create({
        data: {
          orderId: newOrder.id,
          bookId: item.bookId,
          price,
          quantity: item.quantity,
        },
      });

      // Update stock
      await tx.book.update({
        where: { id: item.bookId },
        data: {
          stock: {
            decrement: item.quantity,
          },
          sold: {
            increment: item.quantity,
          },
        },
      });

    }

    // Xóa cart items
    await tx.cartItem.deleteMany({
      where: {
        cartId: cart.id,
      },
    });

    return newOrder;

  });

  redirect(`/orders/${order.id}`);

}