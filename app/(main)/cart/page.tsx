import { prisma } from "@/lib/prisma";
import CartItem from "@/components/cart/CartItem";
import CartSummary from "@/components/cart/CartSummary";
import { auth } from "@/auth";

export default async function CartPage() {
  const session = await auth();

  if (!session?.user?.id) {
    return (
      <div className="max-w-6xl mx-auto py-20 text-center">
        <h1 className="text-2xl font-semibold">Please login to view cart</h1>
      </div>
    );
  }

  const cart = await prisma.cart.findUnique({
    where: { userId: session.user.id },
    include: {
      items: {
        include: {
          book: {
            include: {
              images: {
                where: { isCover: true },
                take: 1,
              },
              author: true,
            },
          },
        },
      },
    },
  });

  if (!cart || cart.items.length === 0) {
    return (
      <div className="max-w-6xl mx-auto py-20 text-center">
        <h1 className="text-2xl font-semibold">Giỏ hàng trống</h1>
      </div>
    );
  }

  const total = cart.items.reduce((sum, item) => {
  const price = item.book.salePrice ?? item.book.price;
  return sum + price * item.quantity;
}, 0);

  return (
    <div className="max-w-7xl mx-auto px-4 py-12">

      <h1 className="text-3xl font-bold mb-8 text-blue-600">
        Giỏ hàng
      </h1>

      <div className="grid lg:grid-cols-3 gap-10">

        <div className="lg:col-span-2 space-y-6">
          {cart.items.map((item) => (
            <CartItem key={item.id} item={item} />
          ))}
        </div>

        <CartSummary total={total} />

      </div>
    </div>
  );
}