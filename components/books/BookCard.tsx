import Image from "next/image";
import Link from "next/link";
import { BookCard as BookCardType } from "@/types";
import { formatPrice } from "@/lib/formatPrice";



export default function BookCard({ book }: { book: BookCardType }) {
  const cover = book.images[0];

  return (
    <Link
      href={`/books/${book.slug}`}
      className="
        group
        w-50
        bg-white
        rounded-xl
        overflow-hidden
        shadow-sm
        transition
        hover:shadow-xl
        hover:-translate-y-1
      "
    >
      {/* Image */}
      <div className="relative w-full h-45 bg-gray-100">

        <Image
          src={cover?.url ?? "/no-image.png"}
          alt={cover?.alt ?? book.title}
          fill
          className="object-cover group-hover:scale-105 transition duration-300"
        />

        {book.salePrice && (
          <div className="absolute top-2 left-2 bg-red-600 text-white text-xs px-2 py-1 rounded">
            Sale
          </div>
        )}

      </div>

      {/* Content */}
      <div className="p-3">

        <h2 className="font-medium text-sm line-clamp-2 min-h-9">
          {book.title}
        </h2>

        <p className="text-xs text-gray-500 mt-1">
          {book.author.name}
        </p>

        <div className="mt-2 flex items-center gap-2">

          {book.salePrice ? (
            <>
              <span className="text-red-600 font-bold text-sm">
                {formatPrice(book.salePrice)}
              </span>

              <span className="line-through text-gray-400 text-xs">
                {formatPrice(book.price)}
              </span>
            </>
          ) : (
            <span className="font-bold text-gray-800 text-sm">
              {formatPrice(book.price)}
            </span>
          )}

        </div>

      </div>
    </Link>
  );
}