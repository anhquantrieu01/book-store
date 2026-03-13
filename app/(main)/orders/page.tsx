import { auth } from "@/auth";
import Pagination from "@/components/Pagination";
import { formatPrice } from "@/lib/formatPrice";
import { prisma } from "@/lib/prisma";
import Image from "next/image";


const PAGE_SIZE = 5;

type Props = {
  searchParams: Promise<{
    page?: string;
  }>;
};


export default async function OrdersPage({ searchParams }: Props) {
  const session = await auth();

  if (!session?.user?.id) {
    return <div className="p-10">Please login</div>;
  }
  const params = await searchParams;

  const page = Number(params?.page) || 1;

  const totalOrders = await prisma.order.count({
    where: {
      userId: session.user.id,
    },
  });
  const orders = await prisma.order.findMany({
    where: {
      userId: session.user.id,
    },
    include: {
      items: {
        include: {
          book: {
            include: {
              images: true,
            },
          },
        },
      },
      payment: true,
    },
    orderBy: {
      createdAt: "desc",
    },
    skip: (page - 1) * PAGE_SIZE,
    take: PAGE_SIZE,
  });
  const totalPages = Math.ceil(totalOrders / PAGE_SIZE);
  return (
    <div className="max-w-5xl mx-auto py-10 px-6">
      <h1 className="text-3xl font-bold mb-8">Đơn hàng của tôi</h1>

      <div className="space-y-6">
        {orders.map((order) => (
          <div
            key={order.id}
            className="bg-white shadow rounded-xl p-6"
          >
            {/* Order header */}
            <div className="flex justify-between mb-4">
              <div>
                <p className="font-semibold">
                  Đơn hàng #{order.id.slice(0, 8)}
                </p>

                <p className="text-sm text-gray-500">
                  {order.createdAt.toDateString()}
                </p>
              </div>

              <div className="text-right">
                <p className="font-semibold">
                  {formatPrice(order.totalPrice)}
                </p>

                <p className="text-sm text-gray-600">
                  {order.status === "PENDING" && "Đang xử lý"}
                  {order.status === "SHIPPED" && "Đang giao hàng"}
                  {order.status === "PAID" && "Đã thanh toán"}
                  {order.status === "COMPLETED" && "Thành công"}
                  {order.status === "CANCELLED" && "Thất bại"}
                </p>
              </div>
            </div>

            {/* Items */}
            <div className="border-t pt-4 space-y-3">
              {order.items.map((item) => {
                const book = item.book;

                const cover =
                  book.images.find((img) => img.isCover) ||
                  book.images[0];

                return (
                  <div
                    key={item.id}
                    className="flex items-center justify-between"
                  >
                    <div className="flex items-center gap-4">
                      <Image
                        src={cover?.url || "/no-image.png"}
                        alt={book.title}
                        width={50}
                        height={70}
                        className="rounded object-cover"
                      />

                      <p className="font-medium">
                        {book.title}
                      </p>
                    </div>

                    <p className="text-gray-600">
                      x{item.quantity}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        ))}
      </div>
      <Pagination totalPages={totalPages} />

    </div>
  );
}