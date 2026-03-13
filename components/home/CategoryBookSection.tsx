import Link from "next/link";
import Image from "next/image";
import { BookCard } from "@/types";
import BookCardItem from "@/components/books/BookCard";
import ProductCarousel from "@/components/carousel/ProductCarousel";

export default function CategoryBookSection({
    title,
    books,
    slug,
    banner,
}: {
    books: BookCard[];
    title: string;
    slug: string;
    banner: string;
}) {
    if (!books.length) return null;

    return (
        <section className="max-w-7xl mx-auto px-4 mt-16 space-y-6">

            {/* Banner */}
            <Link
                href={`/books?c=${slug}`}
                className="block w-full rounded-xl overflow-hidden"
            >
                <Image
                    src={banner}
                    alt={title}
                    width={1920}
                    height={800}
                    className="w-full h-auto"
                    sizes="100vw"
                    priority
                />
            </Link>

            {/* Header */}
            <div className="flex items-center justify-between">
                <h2 className="text-2xl font-bold text-blue-600">{title}</h2>

                <Link
                    href={`/books?category=${slug}`}
                    className="text-blue-600 text-sm hover:underline"
                >
                    Xem tất cả
                </Link>
            </div>

            {/* Books */}
            <ProductCarousel>
                {books.map((book) => (
                    <BookCardItem key={book.id} book={book} />
                ))}
            </ProductCarousel>

        </section>
    );
}