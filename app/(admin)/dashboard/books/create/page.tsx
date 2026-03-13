import { prisma } from "@/lib/prisma";
import { createBook } from "../actions";

export default async function CreateBookPage() {

  const authors = await prisma.author.findMany();
  const categories = await prisma.category.findMany();

  return (
    <div className="p-10 max-w-xl">

      <h1 className="text-3xl font-bold text-blue-700 mb-6">
        Create Book
      </h1>

      <form action={createBook} className="flex flex-col gap-4">

        <input
          name="title"
          placeholder="Book title"
          className="border p-2 rounded"
        />

        <textarea
          name="description"
          placeholder="Book description"
          className="border p-2 rounded"
        />

        <input
          name="price"
          type="number"
          placeholder="Price"
          className="border p-2 rounded"
        />

        <input
          name="salePrice"
          type="number"
          placeholder="Sale price"
          className="border p-2 rounded"
        />

        <input
          name="stock"
          type="number"
          placeholder="Stock"
          className="border p-2 rounded"
        />

        <select name="authorId" className="border p-2 rounded">

          <option>Select author</option>

          {authors.map((a) => (
            <option key={a.id} value={a.id}>
              {a.name}
            </option>
          ))}

        </select>

        <select name="categoryId" className="border p-2 rounded">

          <option>Select category</option>

          {categories.map((c) => (
            <option key={c.id} value={c.id}>
              {c.name}
            </option>
          ))}

        </select>

        <button className="bg-blue-600 text-white py-2 rounded">
          Create Book
        </button>

      </form>

    </div>
  );
}