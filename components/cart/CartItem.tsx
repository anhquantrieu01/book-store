"use client";

import Image from "next/image";
import { updateCartItem, removeCartItem } from "@/actions/cart";
import { useTransition } from "react";
import { useRouter } from "next/navigation";
import { formatPrice } from "@/lib/formatPrice";
import { Minus, Plus } from "lucide-react";
import { CartItemWithBook } from "@/types";

export default function CartItem({ item }: {item: CartItemWithBook}) {

  const router = useRouter();
  const [pending, startTransition] = useTransition();

  const book = item.book;
  const price = book.salePrice ?? book.price;

  function increase() {
    startTransition(async () => {
      await updateCartItem(item.id, item.quantity + 1);
      router.refresh();
    });
  }

  function decrease() {
    startTransition(async () => {
      await updateCartItem(item.id, item.quantity - 1);
      router.refresh();
    });
  }

  function remove() {
    startTransition(async () => {
      await removeCartItem(item.id);
      router.refresh();
    });
  }

  return (
    <div className="flex gap-4 border rounded-lg p-4">

      <div className="w-24 h-32 relative">
        <Image
          src={book.images[0]?.url || "/placeholder.png"}
          alt={book.title}
          fill
          className="object-cover rounded"
        />
      </div>

      <div className="flex-1">

        <h2 className="font-semibold text-lg text-blue-600">
          {book.title}
        </h2>

        <p className="text-sm text-gray-500">
          {book.author.name}
        </p>

        <p className="text-lg font-bold text-red-600 mt-2">
          {formatPrice(price)}
        </p>

        <div className="flex items-center gap-2 mt-3">

          <button
            onClick={decrease}
            disabled={pending}
            className="px-3 py-1 border rounded"
          >
            <Minus size={16} />
          </button>

          <span>{item.quantity}</span>

          <button
            onClick={increase}
            disabled={pending}
            className="px-3 py-1 border rounded"
          >
            <Plus size={16} />
          </button>

        </div>

      </div>

      <button
        onClick={remove}
        disabled={pending}
        className="text-red-500 text-sm"
      >
        Xóa
      </button>

    </div>
  );
}