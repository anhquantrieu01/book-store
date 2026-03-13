import { auth } from "@/auth";
import { prisma } from "@/lib/prisma";
import Link from "next/link";

export default async function AddressesPage() {
  const session = await auth();

  if (!session?.user?.id) {
    return (
      <div className="text-center py-16 text-gray-500">
        Please login
      </div>
    );
  }

  const addresses = await prisma.address.findMany({
    where: {
      userId: session.user.id,
    },
  });

  return (
    <div className="bg-white">

      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8">

        <h1 className="text-2xl font-semibold text-blue-600">
          Địa chỉ của tôi
        </h1>

        <Link
          href="/profile/addresses/new"
          className="inline-flex items-center justify-center bg-blue-600 hover:bg-blue-700 text-white px-5 py-2.5 rounded-lg text-sm font-medium transition"
        >
          Thêm địa chỉ
        </Link>

      </div>

      {/* Empty state */}
      {addresses.length === 0 && (
        <div className="border border-dashed border-gray-200 rounded-xl py-14 text-center">

          <p className="text-gray-700 font-medium">
            Bạn chưa có địa chỉ nào
          </p>

          <p className="text-sm text-gray-500 mt-2">
            Hãy thêm địa chỉ để đặt hàng nhanh hơn
          </p>

        </div>
      )}

      {/* Address list */}
      <div className="space-y-4">

        {addresses.map((addr) => (

          <div
            key={addr.id}
            className="border border-gray-200 rounded-xl p-5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 hover:border-blue-200 transition"
          >

            <div className="space-y-1">

              <p className="font-semibold text-gray-900">
                {addr.fullName} - {addr.phone}
              </p>

              <p className="text-sm text-gray-500 leading-relaxed">
                {addr.detail}, {addr.ward}, {addr.district}, {addr.province}
              </p>

            </div>

            <div className="flex gap-4 text-sm">

              <Link
                href={`/profile/addresses/${addr.id}/edit`}
                className="text-blue-600 hover:text-blue-700 font-medium"
              >
                Sửa
              </Link>

            </div>

          </div>

        ))}

      </div>

    </div>
  );
}