"use client";

import { addToCart } from "@/actions/cart";
import { useTransition } from "react";

export default function AddToCartButton({
  bookId,
}: {
  bookId: string;
}) {

  const [pending, startTransition] = useTransition();

  return (
    <button
      onClick={() =>
        startTransition(() => addToCart(bookId))
      }
      disabled={pending}
      className="flex-1 bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700 transition disabled:opacity-50"
    >
      {pending ? "Đang thêm..." : "Thêm vào giỏ hàng"}
    </button>
  );
}