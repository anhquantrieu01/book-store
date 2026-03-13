import { prisma } from "@/lib/prisma"
import { updateOrderStatus } from "../actions"

export default async function OrderDetail({ params }: { params: Promise<{ id: string }> }) {
    const { id } = await params
    const order = await prisma.order.findUnique({
        where: { id },
        include: {
            user: true,
            address: true,
            items: {
                include: {
                    book: true,
                },
            },
        },
    })

    if (!order) {
        return <div>Order not found</div>
    }

    return (
        <div className="p-10 space-y-8">

            <h1 className="text-2xl font-bold">
                Order Detail
            </h1>

            <div className="space-y-2">

                <p>
                    <b>Customer:</b> {order.user?.email}
                </p>

                <p>
                    <b>Status:</b> {order.status}
                </p>

                <p>
                    <b>Total:</b> ${order.totalPrice}
                </p>

            </div>

            <div>

                <h2 className="text-xl font-semibold mb-3">
                    Shipping Address
                </h2>

                <p>{order.address.fullName}</p>
                <p>{order.address.phone}</p>
                <p>
                    {order.address.detail},{" "}
                    {order.address.ward},{" "}
                    {order.address.district},{" "}
                    {order.address.province}
                </p>

            </div>

            <div>

                <h2 className="text-xl font-semibold mb-3">
                    Order Items
                </h2>

                <table className="w-full border">

                    <thead>
                        <tr className="bg-gray-100">
                            <th className="p-3 border">Book</th>
                            <th className="p-3 border">Price</th>
                            <th className="p-3 border">Qty</th>
                        </tr>
                    </thead>

                    <tbody>

                        {order.items.map((item) => (
                            <tr key={item.id}>

                                <td className="p-3 border">
                                    {item.book.title}
                                </td>

                                <td className="p-3 border">
                                    ${item.price}
                                </td>

                                <td className="p-3 border">
                                    {item.quantity}
                                </td>

                            </tr>
                        ))}

                    </tbody>

                </table>

            </div>

            <div>

                <h2 className="text-xl font-semibold mb-3">
                    Update Status
                </h2>

                <form
                    action={updateOrderStatus.bind(null, order.id)}
                    className="flex gap-4"
                >

                    <select
                        name="status"
                        defaultValue={order.status}
                        className="border p-2"
                    >
                        <option value="PENDING">PENDING</option>
                        <option value="PAID">PAID</option>
                        <option value="SHIPPED">SHIPPED</option>
                        <option value="COMPLETED">COMPLETED</option>
                        <option value="CANCELLED">CANCELLED</option>
                    </select>

                    <button className="bg-green-500 text-white px-4 py-2 rounded">
                        Update
                    </button>

                </form>

            </div>

        </div>
    )
}