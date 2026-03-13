import { formatPrice } from "@/lib/formatPrice";
import Link from "next/link";

export default function CartSummary({ total }: { total: number }) {

  return (
    <div className="border rounded-lg p-6 h-fit">

      <h2 className="text-xl font-semibold mb-4 text-blue-600">
        Tóm tắt đơn hàng
      </h2>

      <div className="flex justify-between mb-2">
        <span>Tạm tính</span>
        <span>{formatPrice(total)}</span>
      </div>

      <div className="flex justify-between mb-4">
        <span>Vận chuyển</span>
        <span>Miễn phí</span>
      </div>

      <div className="border-t pt-4 flex justify-between font-bold text-lg">
        <span>Tổng tiền</span>
        <span>{formatPrice(total)}</span>
      </div>

      <Link
        href="/checkout"
        className="block text-center mt-6 bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700"
      >
        Tiến hành thanh toán
      </Link>

    </div>
  );
}