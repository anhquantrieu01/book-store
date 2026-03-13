"use server";

import { prisma } from "@/lib/prisma";
import { auth } from "@/auth";

export async function addAddress(formData: FormData) {

  const session = await auth();

  if (!session?.user?.id) {
    throw new Error("Unauthorized");
  }

  const userId = session.user.id;

  await prisma.address.create({
    data: {
      userId,
      fullName: formData.get("fullName") as string,
      phone: formData.get("phone") as string,
      province: formData.get("province") as string,
      district: formData.get("district") as string,
      ward: formData.get("ward") as string,
      detail: formData.get("detail") as string,
    },
  });
}

export async function updateAddress(
  id: string,
  formData: FormData
) {

  await prisma.address.update({
    where: { id },
    data: {
      fullName: formData.get("fullName") as string,
      phone: formData.get("phone") as string,
      province: formData.get("province") as string,
      district: formData.get("district") as string,
      ward: formData.get("ward") as string,
      detail: formData.get("detail") as string,
    },
  });

}