import Link from "next/link";
import { prisma } from "@/lib/prisma";
import { deleteCategory } from "./actions";
import Pagination from "@/components/Pagination";


const PAGE_SIZE = 5;

type Props = {
  searchParams: Promise<{
    page?: string;
  }>;
};


export default async function CategoriesPage({ searchParams }: Props) {

  const params = await searchParams;

  const page = Number(params?.page) || 1;

  const totalCategories = await prisma.category.count();

  const categories = await prisma.category.findMany({
    orderBy: { name: "asc" },
    skip: (page - 1) * PAGE_SIZE,
    take: PAGE_SIZE,
  });

  const totalPages = Math.ceil(totalCategories / PAGE_SIZE);

  return (
    <div className="p-10">

      <div className="flex justify-between items-center mb-6">

        <h1 className="text-3xl font-bold text-blue-700">
          Categories
        </h1>

        <Link
          href="/dashboard/categories/create"
          className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
        >
          + Add Category
        </Link>

      </div>

      <table className="w-full bg-white shadow rounded">

        <thead className="bg-blue-100">
          <tr>
            <th className="p-3 text-left">Name</th>
            <th className="p-3 text-left">Slug</th>
            <th className="p-3 text-center">Action</th>
          </tr>
        </thead>

        <tbody>

          {categories.map((cat) => (

            <tr key={cat.id} className="border-t">

              <td className="p-3">{cat.name}</td>

              <td className="p-3 text-gray-500">
                {cat.slug}
              </td>

              <td className="p-3 flex justify-center gap-2">

                <Link
                  href={`/dashboard/categories/${cat.id}/edit`}
                  className="bg-blue-500 text-white px-3 py-1 rounded"
                >
                  Edit
                </Link>

                <form action={deleteCategory}>
                  <input type="hidden" name="id" value={cat.id} />

                  <button className="bg-red-500 text-white px-3 py-1 rounded">
                    Delete
                  </button>

                </form>

              </td>

            </tr>

          ))}

        </tbody>

      </table>
      <Pagination totalPages={totalPages} />

    </div>
  );
}