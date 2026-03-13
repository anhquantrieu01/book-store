import Link from "next/link";
import { prisma } from "@/lib/prisma";
import { deleteAuthor } from "./actions";
import Pagination from "@/components/Pagination";


const PAGE_SIZE = 5;

type Props = {
  searchParams: Promise<{
    page?: string;
  }>;
};
export default async function AuthorsPage({ searchParams }: Props) {


  const params = await searchParams;

  const page = Number(params?.page) || 1;

  const totalAuthors = await prisma.author.count();


  const authors = await prisma.author.findMany({
    orderBy: { name: "asc" },
    skip: (page - 1) * PAGE_SIZE,
    take: PAGE_SIZE,
  });

  const totalPages = Math.ceil(totalAuthors / PAGE_SIZE);

  return (
    <div className="p-10">

      <div className="flex justify-between items-center mb-6">

        <h1 className="text-3xl font-bold text-blue-700">
          Authors
        </h1>

        <Link
          href="/dashboard/authors/create"
          className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
        >
          + Add Author
        </Link>

      </div>

      <table className="w-full bg-white shadow rounded">

        <thead className="bg-blue-100">
          <tr>
            <th className="p-3 text-left">Name</th>
            <th className="p-3 text-left">Bio</th>
            <th className="p-3 text-center">Action</th>
          </tr>
        </thead>

        <tbody>

          {authors.map((author) => (

            <tr key={author.id} className="border-t">

              <td className="p-3">{author.name}</td>

              <td className="p-3 text-gray-600">
                {author.bio || "No bio"}
              </td>

              <td className="p-3 flex justify-center gap-2">

                <Link
                  href={`/dashboard/authors/${author.id}/edit`}
                  className="bg-blue-500 text-white px-3 py-1 rounded"
                >
                  Edit
                </Link>

                <form action={deleteAuthor}>
                  <input type="hidden" name="id" value={author.id} />

                  <button className="bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600">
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