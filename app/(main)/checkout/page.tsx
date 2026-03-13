import { prisma } from "@/lib/prisma";
import { auth } from "@/auth";
import { redirect } from "next/navigation";
import Image from "next/image";
import AddressForm from "@/components/AddressForm";
import { placeOrder } from "@/actions/order";

export default async function CheckoutPage() {

    const session = await auth();

    if (!session?.user?.id) {
        redirect("/login");
    }

    const userId = session.user.id;

    const cart = await prisma.cart.findUnique({
        where: { userId },
        include: {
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

    if (!cart || cart.items.length === 0) {
        redirect("/cart");
    }

    const addresses = await prisma.address.findMany({
        where: { userId },
    });

    const total = cart.items.reduce((sum, item) => {
        const price = item.book.salePrice ?? item.book.price;
        return sum + price * item.quantity;
    }, 0);

    return (
        <div className="max-w-7xl mx-auto px-4 py-10">

            {/* Title */}
            <h1 className="text-3xl font-bold text-gray-900 mb-8">
                Thanh toán
            </h1>

            <div className="grid lg:grid-cols-3 gap-10">

                {/* LEFT */}
                <div className="lg:col-span-2 space-y-6">

                    {/* ADDRESS */}
                    <div className="bg-white border border-blue-100 rounded-2xl p-6 shadow-sm ">

                        <h2 className="font-semibold text-lg mb-4">
                            Địa chỉ giao hàng
                        </h2>

                        {addresses.length === 0 ? (
                            <AddressForm />
                        ) : (
                            <div className="space-y-3">
                                {addresses.map((a) => (
                                    <label
                                        key={a.id}
                                        className="flex gap-3 p-4 border border-gray-200 rounded-lg cursor-pointer hover:border-blue-400"
                                    >
                                        <input
                                            type="radio"
                                            name="addressId"
                                            value={a.id}
                                            form="checkout-form"
                                            required
                                            className="mt-1"
                                        />

                                        <div className="text-sm">
                                            <p className="font-semibold text-gray-900">
                                                {a.fullName} - {a.phone}
                                            </p>

                                            <p className="text-gray-500">
                                                {a.detail}, {a.ward}, {a.district}, {a.province}
                                            </p>
                                        </div>
                                    </label>
                                ))}
                            </div>
                        )}

                    </div>

                    {/* CART ITEMS */}
                    <div className="bg-white border border-blue-100 rounded-2xl p-6 shadow-sm">

                        <h2 className="font-semibold text-lg mb-5">
                            Sản phẩm
                        </h2>

                        <div className="space-y-5">

                            {cart.items.map((item) => {

                                const price = item.book.salePrice ?? item.book.price;

                                return (
                                    <div
                                        key={item.id}
                                        className="flex items-center gap-4 pb-5 border-b last:border-b-0"
                                    >

                                        <div className="relative w-17.5 h-22.5 bg-gray-50 rounded overflow-hidden">

                                            <Image
                                                src={item.book.images[0]?.url ?? "/book.jpg"}
                                                alt={item.book.title}
                                                fill
                                                className="object-cover"
                                            />

                                        </div>

                                        <div className="flex-1 space-y-1">

                                            <p className="font-semibold text-gray-900">
                                                {item.book.title}
                                            </p>

                                            <p className="text-sm text-gray-500">
                                                {item.book.author.name}
                                            </p>

                                            <p className="text-sm text-gray-500">
                                                Số lượng: {item.quantity}
                                            </p>

                                        </div>

                                        <div className="font-semibold text-blue-600">

                                            {(price * item.quantity).toLocaleString()}đ

                                        </div>

                                    </div>
                                );
                            })}

                        </div>

                    </div>

                </div>

                {/* RIGHT */}
                <div>

                    <div className="bg-white border border-blue-100 rounded-2xl p-6 shadow-sm lg:sticky lg:top-24">

                        <h2 className="font-semibold text-lg mb-5">
                            Tổng đơn hàng
                        </h2>

                        <div className="space-y-3 text-sm">

                            <div className="flex justify-between">
                                <span className="text-gray-600">Tạm tính</span>
                                <span>{total.toLocaleString()}đ</span>
                            </div>

                            <div className="flex justify-between">
                                <span className="text-gray-600">Phí vận chuyển</span>
                                <span>0đ</span>
                            </div>

                        </div>

                        <div className="border-t mt-5 pt-4 flex justify-between font-bold text-lg">

                            <span>Tổng cộng</span>

                            <span className="text-blue-600">
                                {total.toLocaleString()}đ
                            </span>

                        </div>

                        <form
                            id="checkout-form"
                            action={placeOrder}
                            className="mt-6"
                        >

                            <input
                                type="hidden"
                                name="totalPrice"
                                value={total}
                            />

                            <button
                                className="w-full bg-blue-600 hover:bg-blue-700 transition text-white py-3 rounded-lg font-semibold"
                            >
                                Đặt hàng
                            </button>

                        </form>

                    </div>

                </div>

            </div>

        </div>
    );
}