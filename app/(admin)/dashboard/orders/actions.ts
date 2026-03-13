"use server"

import { prisma } from "@/lib/prisma"
import { revalidatePath } from "next/cache"

export async function updateOrderStatus(
  id: string,
  formData: FormData
) {
  const status = formData.get("status") as
    | "PENDING"
    | "PAID"
    | "SHIPPED"
    | "COMPLETED"
    | "CANCELLED"

  await prisma.order.update({
    where: { id },
    data: { status },
  })

  revalidatePath("/dashboard/orders")
}

export async function deleteOrder(id: string) {
  await prisma.order.delete({
    where: { id },
  })

  revalidatePath("/dashboard/orders")
}