import { prisma } from "@/lib/prisma";
import { auth } from "@/auth";
import { redirect, notFound } from "next/navigation";
import Image from "next/image";

export default async function OrderDetailPage({ params }: { params: Promise<{ id: string }> }) {
    const { id } = await params
    const session = await auth();

    if (!session?.user?.id) {
        redirect("/login");
    }

    const userId = session.user.id;

    const order = await prisma.order.findUnique({
        where: {
            id
        },
        include: {
            address: true,
            items: {
                include: {
                    book: {
                        include: {
                            images: true,
                            author: true,
                        },
                    },
                },
            },
        },
    });

    if (!order) {
        notFound();
    }

    // chỉ cho user xem đơn của mình
    if (order.userId !== userId) {
        redirect("/");
    }

    return (
        <div className="max-w-6xl mx-auto px-4 py-10">

            <h1 className="text-3xl font-bold mb-8">
                Chi tiết đơn hàng
            </h1>

            {/* ORDER INFO */}
            <div className="border rounded-lg p-6 mb-8">

                <div className="flex justify-between mb-2">
                    <span className="font-medium">Mã đơn:</span>
                    <span>{order.id}</span>
                </div>

                <div className="flex justify-between mb-2">
                    <span className="font-medium">Trạng thái:</span>
                    <span className="text-blue-600 font-medium">
                        {order.status}
                    </span>
                </div>

                <div className="flex justify-between">
                    <span className="font-medium">Ngày đặt:</span>
                    <span>
                        {new Date(order.createdAt).toLocaleDateString()}
                    </span>
                </div>

            </div>

            {/* ADDRESS */}
            <div className="border rounded-lg p-6 mb-8">

                <h2 className="font-semibold mb-4">
                    Địa chỉ giao hàng
                </h2>

                <p className="font-medium">
                    {order.address.fullName}
                </p>

                <p>
                    {order.address.phone}
                </p>

                <p>
                    {order.address.detail}, {order.address.ward},{" "}
                    {order.address.district}, {order.address.province}
                </p>

            </div>

            {/* ITEMS */}
            <div className="border rounded-lg p-6 mb-8">

                <h2 className="font-semibold mb-4">
                    Sản phẩm
                </h2>

                <div className="space-y-4">

                    {order.items.map((item) => (

                        <div
                            key={item.id}
                            className="flex items-center gap-4 border-b pb-4"
                        >

                            <Image
                                src={item.book.images[0]?.url ?? "/book.jpg"}
                                alt={item.book.title}
                                width={70}
                                height={90}
                                className="rounded object-cover"
                            />

                            <div className="flex-1">

                                <p className="font-medium">
                                    {item.book.title}
                                </p>

                                <p className="text-sm text-gray-500">
                                    {item.book.author.name}
                                </p>

                                <p className="text-sm">
                                    Số lượng: {item.quantity}
                                </p>

                            </div>

                            <div className="font-semibold">
                                {(item.price * item.quantity).toLocaleString()}đ
                            </div>

                        </div>

                    ))}

                </div>

            </div>

            {/* TOTAL */}
            <div className="border rounded-lg p-6">

                <div className="flex justify-between text-lg font-bold">
                    <span>Tổng thanh toán</span>
                    <span>{order.totalPrice.toLocaleString()}đ</span>
                </div>

            </div>

        </div>
    );
}