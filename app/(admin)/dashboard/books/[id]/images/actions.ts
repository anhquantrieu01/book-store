"use server";

import { prisma } from "@/lib/prisma";
import cloudinary from "@/lib/cloudinary";
import slugify from "slugify";
import { revalidatePath } from "next/cache";

export async function uploadBookImages(formData: FormData) {
  const bookId = formData.get("bookId") as string;
  const files = formData.getAll("images") as File[];
  const isCover = formData.get("isCover") === "true";
  if (isCover) {
    await prisma.bookImage.updateMany({
      where: { bookId },
      data: { isCover: false },
    });
  }
  const book = await prisma.book.findUnique({
    where: { id: bookId },
    include: { images: true },
  });

  if (!book) return;

  const slug = slugify(book.title, { lower: true, strict: true, locale: "vi" });

  let index = book.images.length + 1;

  for (const file of files) {
    const bytes = await file.arrayBuffer();
    const buffer = Buffer.from(bytes);

    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const result: any = await new Promise((resolve, reject) => {
      cloudinary.uploader
        .upload_stream(
          {
            folder: "books",
            public_id: `${slug}-${index}`,
          },
          (error, result) => {
            if (error) reject(error);
            resolve(result);
          },
        )
        .end(buffer);
    });

    await prisma.bookImage.create({
      data: {
        url: result.secure_url,
        publicId: result.public_id,
        alt: `${book.title} image ${index}`,
        bookId,
        isCover,
      },
    });

    index++;
  }

  revalidatePath(`/dashboard/books/${bookId}/images`);
}

export async function deleteBookImage(formData: FormData) {
  const imageId = formData.get("imageId") as string;

  const image = await prisma.bookImage.findUnique({
    where: { id: imageId },
  });

  if (!image) return;

  await cloudinary.uploader.destroy(image.publicId);

  await prisma.bookImage.delete({
    where: { id: imageId },
  });

  revalidatePath(`/dashboard/books`);
}
