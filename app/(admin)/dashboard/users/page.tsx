import { prisma } from "@/lib/prisma";
import { deleteUser } from "./actions";
import Pagination from "@/components/Pagination";
import Link from "next/link";

const PAGE_SIZE = 5;

type Props = {
  searchParams: Promise<{
    page?: string;
  }>;
};

export default async function UsersPage({ searchParams }: Props) {

  const params = await searchParams;

  const page = Number(params?.page) || 1;

  const totalUsers = await prisma.user.count();

  const users = await prisma.user.findMany({
    orderBy: {
      createdAt: "desc",
    },
    skip: (page - 1) * PAGE_SIZE,
    take: PAGE_SIZE,
  });

  const totalPages = Math.ceil(totalUsers / PAGE_SIZE);

  return (
    <div className="p-10">

      <h1 className="text-3xl font-bold text-blue-700 mb-6">
        Users
      </h1>

      <table className="w-full bg-white shadow rounded">

        <thead className="bg-blue-100">
          <tr>
            <th className="p-3 text-left">Name</th>
            <th className="p-3 text-left">Email</th>
            <th className="p-3 text-left">Role</th>
            <th className="p-3 text-left">Created</th>
            <th className="p-3 text-center">Action</th>
          </tr>
        </thead>

        <tbody>

          {users.map((user) => (

            <tr key={user.id} className="border-t">

              <td className="p-3">
                {user.name || "No name"}
              </td>

              <td className="p-3 text-gray-600">
                {user.email}
              </td>

              <td className="p-3">
                {user.role}
              </td>

              <td className="p-3 text-gray-500">
                {user.createdAt.toDateString()}
              </td>

              <td className="p-3 text-center">
              <Link
                  href={`/dashboard/users/edit/${user.id}`}
                  className="text-blue-500"
                >
                  Edit
                </Link>
                <form action={deleteUser}>

                  <input
                    type="hidden"
                    name="id"
                    value={user.id}
                  />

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