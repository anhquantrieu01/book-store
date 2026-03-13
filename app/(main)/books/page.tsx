import { prisma } from "@/lib/prisma";
import BookGrid from "@/components/books/BookGrid";
import Pagination from "@/components/books/Pagination";
import BookToolbar from "@/components/books/BookToolbar";

import { SearchParams } from "@/types";
import { Prisma } from "@/generated/prisma/client";
import { Metadata } from "next";
const baseUrl = process.env.NEXT_PUBLIC_SITE_URL!;
export const metadata: Metadata = {
  metadataBase: new URL(baseUrl),
  title: "Mua sách online | Nhà sách online",
  description:
    "Khám phá hàng nghìn đầu sách từ lập trình, kinh doanh, kỹ năng sống với giá tốt.",
  alternates: {
    canonical: `${baseUrl}/books`,
  },
  openGraph: {
    title: "Mua sách online",
    description:
      "Khám phá hàng nghìn đầu sách hay với giá ưu đãi.",
    url: `${baseUrl}/books`,
    type: "website",
  },
  robots: {
    index: true,
    follow: true,
  },
};



export default async function BooksPage({
  searchParams,
}: {
  searchParams: Promise<SearchParams>;
}) {
  const params = await searchParams;

  const page = Math.max(Number(params.page ?? 1), 1);
  const limit = 8;

  const where: Prisma.BookWhereInput = {};

  if (params.q) {
    where.title = {
      contains: params.q,
      mode: "insensitive",
    };
  }

  if (params.category) {
    where.OR = [
      {
        category: {
          slug: params.category,
        },
      },
      {
        category: {
          parent: {
            slug: params.category,
          },
        },
      },
    ];
  }

  if (params.min || params.max) {
    where.price = {
      gte: Number(params.min ?? 0),
      lte: Number(params.max ?? 1000000),
    };
  }

  let orderBy: Prisma.BookOrderByWithRelationInput = {
    createdAt: "desc",
  };

  if (params.sort === "price_asc") {
    orderBy = { price: "asc" };
  }

  if (params.sort === "price_desc") {
    orderBy = { price: "desc" };
  }

  const [books, totalBooks, categories] = await Promise.all([
    prisma.book.findMany({
      where,
      skip: (page - 1) * limit,
      take: limit,
      orderBy,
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

        images: {
          where: {
            isCover: true,
          },
          take: 1,
          select: {
            url: true,
            alt: true,
          },
        },
      },
    }),

    prisma.book.count({ where }),

    prisma.category.findMany({
      select: {
        id: true,
        name: true,
        slug: true
      },
      orderBy: {
        name: "asc",
      },
    }),
  ]);

  const totalPages = Math.ceil(totalBooks / limit);

  return (
    <div className="max-w-7xl mx-auto px-4 py-10">

      {/* Header */}
      <div className="mb-8 flex flex-col gap-2">

        <h1 className="text-3xl font-bold text-blue-600">
          Tất cả sách
        </h1>

        <p className="text-sm text-gray-500">
          {totalBooks} sách có sẵn
        </p>

      </div>

      {/* Layout */}
      <div className="grid lg:grid-cols-[260px_1fr] gap-8">

        {/* Sidebar */}
        <aside className="hidden lg:block">

          <div className="sticky top-24 bg-white border rounded-xl p-5">

            <BookToolbar
              categories={categories}
            />

          </div>

        </aside>

        {/* Content */}
        <main className="space-y-6">

          {/* Toolbar (mobile) */}
          <div className="lg:hidden">
            <BookToolbar
              categories={categories}
            />
          </div>

          {/* Result info */}
          <div className="flex items-center justify-between">

            <p className="text-sm text-gray-500">
              Hiển thị{" "}
              <span className="font-medium">
                {books.length}
              </span>{" "}
              /{" "}
              <span className="font-medium">
                {totalBooks}
              </span>{" "}
              sách
            </p>

          </div>

          {/* Books */}
          {books.length === 0 ? (

            <div className="border rounded-xl py-20 text-center">

              <p className="text-lg font-semibold text-gray-700">
                Không tìm thấy sách
              </p>

              <p className="text-sm text-gray-500 mt-2">
                Thử thay đổi bộ lọc
              </p>

            </div>

          ) : (

            <BookGrid books={books} />

          )}

          {/* Pagination */}
          {totalPages > 1 && (

            <Pagination
              totalPages={totalPages}
              currentPage={page}
              params={params}
            />

          )}

        </main>

      </div>

    </div>
  );
}