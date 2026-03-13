"use server";

import { prisma } from "@/lib/prisma";
import { auth } from "@/auth";

export async function updateProfile(formData: FormData) {

  const session = await auth();

  if (!session?.user?.id) {
    throw new Error("Unauthorized");
  }

  const name = formData.get("name") as string;

  await prisma.user.update({
    where: {
      id: session.user.id,
    },
    data: {
      name,
    },
  });

  return { success: true };
}