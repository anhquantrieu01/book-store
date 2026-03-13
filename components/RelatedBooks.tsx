import { prisma } from "@/lib/prisma";
import BookGrid from "@/components/books/BookGrid";
import Link from "next/link";

type Props = {
  categoryId: string;
  currentBookId: string;
};

export default async function RelatedBooks({
  categoryId,
  currentBookId,
}: Props) {
  const books = await prisma.book.findMany({
    where: {
      categoryId,
      NOT: {
        id: currentBookId,
      },
    },
    take: 6,
    orderBy: {
      createdAt: "desc",
    },
    select: {
      id: true,
      title: true,
      slug: true,
      price: true,
      salePrice: true,
      author: {
        select: {
          name: true,
        },
      },
      category: {
        select: {
          name: true,
        },
      },
      images: {
        select: {
          url: true,
          alt: true,
        },
        take: 1,
      },
    },
  });

  if (books.length === 0) return null;

  return (
    <section className="mt-20">

      <div className="flex items-center justify-between mb-6">

        <h2 className="text-xl font-bold">
          Sách liên quan
        </h2>

        <Link
          href="/books"
          className="text-sm text-blue-600 hover:underline"
        >
          Xem tất cả
        </Link>

      </div>

      <BookGrid books={books} />

    </section>
  );
}