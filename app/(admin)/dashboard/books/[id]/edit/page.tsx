import { prisma } from "@/lib/prisma";
import { updateBook } from "../../actions";

export default async function EditBookPage({ params }: { params: Promise<{ id: string }> }) {

  const { id } = await params;

  const book = await prisma.book.findUnique({
    where: { id },
  });

  const authors = await prisma.author.findMany();
  const categories = await prisma.category.findMany();

  if (!book) return "Book not found";

  return (
    <div className="p-10 max-w-xl">

      <h1 className="text-3xl font-bold text-blue-700 mb-6">
        Edit Book
      </h1>

      <form action={updateBook} className="flex flex-col gap-4">

        <input type="hidden" name="id" value={book.id} />

        <input
          name="title"
          defaultValue={book.title}
          className="border p-2 rounded"
        />

        <textarea
          name="description"
          defaultValue={book.description || ""}
          className="border p-2 rounded"
        />

       

        <input
          name="price"
          type="number"
          defaultValue={book.price}
          className="border p-2 rounded"
        />

        <input
          name="salePrice"
          type="number"
          defaultValue={book.salePrice || ""}
          className="border p-2 rounded"
        />

        <input
          name="stock"
          type="number"
          defaultValue={book.stock}
          className="border p-2 rounded"
        />

        <select
          name="authorId"
          defaultValue={book.authorId}
          className="border p-2 rounded"
        >

          {authors.map((a) => (
            <option key={a.id} value={a.id}>
              {a.name}
            </option>
          ))}

        </select>

        <select
          name="categoryId"
          defaultValue={book.categoryId}
          className="border p-2 rounded"
        >

          {categories.map((c) => (
            <option key={c.id} value={c.id}>
              {c.name}
            </option>
          ))}

        </select>

        <button className="bg-blue-600 text-white py-2 rounded">
          Update Book
        </button>

      </form>

    </div>
  );
}