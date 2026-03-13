import Link from "next/link";
import { prisma } from "@/lib/prisma";
import { deleteBook } from "./actions";
import Image from "next/image";
import Pagination from "@/components/Pagination";

const PAGE_SIZE = 5;
type Props = {
  searchParams: Promise<{
    page?: string;
  }>;
};


export default async function BooksPage({ searchParams }: Props) {

  const params = await searchParams;

  const page = Number(params?.page) || 1;

  const totalBooks = await prisma.book.count();

  const books = await prisma.book.findMany({
    skip: (page - 1) * PAGE_SIZE,
    take: PAGE_SIZE,
    include: {
      author: true,
      category: true,
      images: true
    },
  });
  const totalPages = Math.ceil(totalBooks / PAGE_SIZE);

  return (
    <div className="p-10">

      <div className="flex justify-between mb-6">
        <h1 className="text-3xl font-bold text-blue-700">
          Books
        </h1>

        <Link
          href="/dashboard/books/create"
          className="bg-blue-600 text-white px-4 py-2 rounded"
        >
          + Add Book
        </Link>
      </div>

      <table className="w-full bg-white shadow rounded">

        <thead className="bg-blue-100">
          <tr>
            <th className="p-3 text-left">Image</th>
            <th className="p-3 text-left">Title</th>
            <th className="p-3 text-left">Author</th>
            <th className="p-3 text-left">Category</th>
            <th className="p-3 text-left">Price</th>
            <th className="p-3 text-left">Stock</th>
            <th className="p-3 text-center">Action</th>
          </tr>
        </thead>

        <tbody>

          {books.map((book) => {

            const cover =
              book.images.find((img) => img.isCover) || book.images[0];

            return (
              <tr key={book.id} className="border-t">

                <td className="p-3">
                  {cover?.url ? (
                    <Image
                      src={cover.url}
                      alt={cover.alt || book.title}
                      width={64}
                      height={64}
                      className="w-16 h-16 object-cover"
                    />
                  ) : (
                    <span className="text-gray-500">No image</span>
                  )}
                </td>

                <td className="p-3">{book.title}</td>

                <td className="p-3">{book.author.name}</td>

                <td className="p-3">{book.category.name}</td>

                <td className="p-3">${book.price}</td>

                <td className="p-3">{book.stock}</td>

                <td className="p-3 flex justify-center gap-2">

                  <Link
                    href={`/dashboard/books/${book.id}/edit`}
                    className="bg-blue-500 text-white px-3 py-1 rounded"
                  >
                    Edit
                  </Link>

                  <Link
                    href={`/dashboard/books/${book.id}/images`}
                    className="bg-blue-500 text-white px-3 py-1 rounded"
                  >
                    Images
                  </Link>

                  <form action={deleteBook}>
                    <input type="hidden" name="id" value={book.id} />

                    <button className="bg-red-500 text-white px-3 py-1 rounded">
                      Delete
                    </button>
                  </form>

                </td>

              </tr>
            );
          })}

        </tbody>

      </table>

      <Pagination
        totalPages={totalPages}
      />

    </div>
  );
}