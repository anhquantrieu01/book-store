import { prisma } from "@/lib/prisma"
import { deleteOrder } from "./actions"
import Link from "next/link"
import Pagination from "@/components/Pagination";

const PAGE_SIZE = 5;

type Props = {
  searchParams: Promise<{
    page?: string;
  }>;
};
export default async function OrdersPage({ searchParams }: Props) {


  const params = await searchParams;

  const page = Number(params?.page) || 1;

  const totalOrders = await prisma.order.count();
  const orders = await prisma.order.findMany({
    include: {
      user: true,
      items: true,
    },
    orderBy: {
      createdAt: "desc",
    },
    skip: (page - 1) * PAGE_SIZE,
    take: PAGE_SIZE,
  })
  const totalPages = Math.ceil(totalOrders / PAGE_SIZE);


  return (
    <div className="p-10">

      <h1 className="text-2xl font-bold mb-6">
        Orders
      </h1>

      <table className="w-full border">

        <thead>
          <tr className="bg-gray-100">
            <th className="p-3 border">Order ID</th>
            <th className="p-3 border">Customer</th>
            <th className="p-3 border">Items</th>
            <th className="p-3 border">Total</th>
            <th className="p-3 border">Status</th>
            <th className="p-3 border">Action</th>
          </tr>
        </thead>

        <tbody>

          {orders.map((order) => (
            <tr key={order.id}>

              <td className="p-3 border">
                {order.id.slice(0, 8)}
              </td>

              <td className="p-3 border">
                {order.user?.email}
              </td>

              <td className="p-3 border">
                {order.items.length}
              </td>

              <td className="p-3 border">
                ${order.totalPrice}
              </td>

              <td className="p-3 border">
                {order.status}
              </td>

              <td className="p-3 border flex gap-3">

                <Link
                  href={`/dashboard/orders/${order.id}`}
                  className="text-blue-500"
                >
                  View
                </Link>

                <form action={deleteOrder.bind(null, order.id)}>
                  <button className="text-red-500">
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
  )
}