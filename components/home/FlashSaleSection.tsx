import Link from "next/link";
import { BookCard } from "@/types";
import BookCardItem from "@/components/books/BookCard";
import ProductCarousel from "@/components/carousel/ProductCarousel";

export default function FlashSaleSection({
    books,
}: {
    books: BookCard[];
}) {
    if (!books.length) return null;

    return (
        <section className="max-w-7xl mx-auto px-4 mt-12">

            {/* Header */}
            <div className="flex items-center justify-between mb-6">

                <h2 className="text-2xl font-bold text-red-600">
                    ⚡ Flash Sale
                </h2>

                <Link
                    href="/books?sort=flash-sale"
                    className="text-blue-600 text-sm hover:underline"
                >
                    Xem tất cả
                </Link>

            </div>

            <ProductCarousel autoplay={false}>
                {books.map((book) => (
                    <BookCardItem key={book.id} book={book} />
                ))}
            </ProductCarousel>

        </section>
    );
}