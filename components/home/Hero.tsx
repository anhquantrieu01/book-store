import Link from "next/link";
import Image from "next/image";

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-r from-blue-500 via-blue-600 to-blue-700 text-white">

      {/* background blur */}
      <div className="absolute -top-40 -left-40 w-96 h-96 bg-blue-300/30 rounded-full blur-3xl"></div>
      <div className="absolute -bottom-40 -right-40 w-96 h-96 bg-blue-400/30 rounded-full blur-3xl"></div>

      <div className="max-w-7xl mx-auto px-6 py-28 grid md:grid-cols-2 gap-12 items-center">

        {/* LEFT */}
        <div>
          <h1 className="text-4xl md:text-6xl font-bold leading-tight">
            Khám phá
            <span className="block text-blue-200">
              Cuốn Sách Yêu Thích Tiếp Theo
            </span>
          </h1>

          <p className="mt-6 text-lg text-white/90 max-w-xl">
            Khám phá hàng nghìn cuốn sách từ các tác giả nổi tiếng.
            Tìm tiểu thuyết, sách kinh doanh, phát triển bản thân và nhiều hơn nữa — tất cả trong một nơi.
          </p>

          <div className="mt-8 flex flex-wrap gap-4">
            <Link
              href="/books"
              className="bg-white text-blue-600 px-6 py-3 rounded-lg font-semibold hover:bg-gray-100 transition"
            >
              Xem Sách
            </Link>

            
          </div>

          {/* stats */}
          <div className="flex gap-8 mt-10 text-sm">
            <div>
              <p className="text-2xl font-bold">10k+</p>
              <p className="text-white/80">Sách</p>
            </div>

            <div>
              <p className="text-2xl font-bold">5k+</p>
              <p className="text-white/80">Tác giả</p>
            </div>

            <div>
              <p className="text-2xl font-bold">20k+</p>
              <p className="text-white/80">Độc giả</p>
            </div>
          </div>
        </div>

        {/* RIGHT */}
        <div className="relative flex justify-center">
          <Image
            src="/images/banner.png"
            alt="Sách"
            width={420}
            height={420}
            className="drop-shadow-2xl"
          />

          {/* floating card */}
          <div className="absolute bottom-8 left-0 bg-white text-black rounded-xl shadow-xl p-4 w-48">
            <p className="font-semibold text-sm">
              Sách Bán Chạy
            </p>
            <p className="text-xs text-gray-500">
              Atomic Habits
            </p>
          </div>

          <div className="absolute top-8 right-0 bg-white text-black rounded-xl shadow-xl p-4 w-48">
            <p className="font-semibold text-sm">
              Sách Mới
            </p>
            <p className="text-xs text-gray-500">
              Psychology of Money
            </p>
          </div>
        </div>

      </div>
    </section>
  );
}