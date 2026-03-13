import BookTabs from "@/components/books/BookTabs";
import RelatedBooks from "@/components/RelatedBooks";
import { prisma } from "@/lib/prisma";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import AddToCartButton from "@/components/cart/AddToCartButton";
import ReviewList from "@/components/reviews/ReviewList";
import { formatPrice } from "@/lib/formatPrice";
import { Star } from "lucide-react";
import ReviewForm from "@/components/reviews/ReviewForm";
import { auth } from "@/auth";

const baseUrl = process.env.NEXT_PUBLIC_SITE_URL;

export const revalidate = 86400;

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;

  const book = await prisma.book.findUnique({
    where: { slug },
    include: {
      author: true,
      category: true,
      images: true,
    },
  });

  if (!book) return {};

  const image = book.images[0]?.url || "/og-image.png";

  return {
    title: `${book.title} | Nhà sách online`,
    description: book.description || `Mua sách ${book.title} chính hãng giá tốt.`,

    keywords: [
      book.title,
      book.author.name,
      book.category.name,
      "mua sách online",
      "nhà sách online",
    ],

    robots: {
      index: true,
      follow: true,
    },

    alternates: {
      canonical: `${baseUrl}/books/${book.slug}`,
    },

    openGraph: {
      title: book.title,
      description: book.description,
      url: `${baseUrl}/books/${book.slug}`,
      siteName: "Nhà sách online",
      images: [
        {
          url: image,
          width: 1200,
          height: 630,
          alt: book.title,
        },
      ],
      locale: "vi_VN",
      type: "website",
    },

    twitter: {
      card: "summary_large_image",
      title: book.title,
      description: book.description,
      images: [image],
    },
  };
}

export async function generateStaticParams() {
  const books = await prisma.book.findMany({
    select: { slug: true },
  });

  return books.map((book) => ({
    slug: book.slug,
  }));
}

export default async function BookDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;

  const book = await prisma.book.findUnique({
    where: { slug },
    include: {
      author: true,
      category: true,
      images: true,
    },
  });

  if (!book) return notFound();

  const reviews = await prisma.review.findMany({
    where: { bookId: book.id },
    include: { user: true },
  });

  const session = await auth();
  const userId = session?.user?.id;
  const userReview = reviews.find((r) => r.userId === userId);

  const hasPurchased = await prisma.orderItem.findFirst({
    where: {
      bookId: book.id,
      order: {
        userId,
      },
    },
  });

  const avgRating =
    reviews.length > 0
      ? reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length
      : 0;

  const cover = book.images[0];

  const price = book.salePrice || book.price;

  const structuredData = {
    "@context": "https://schema.org",
    "@type": "Book",
    name: book.title,
    image: cover?.url,
    description: book.description,

    author: {
      "@type": "Person",
      name: book.author.name,
    },

    publisher: {
      "@type": "Organization",
      name: "Nhà sách online",
    },



    aggregateRating: reviews.length
      ? {
        "@type": "AggregateRating",
        ratingValue: avgRating.toFixed(1),
        reviewCount: reviews.length,
      }
      : undefined,

    offers: {
      "@type": "Offer",
      price: price,
      priceCurrency: "VND",
      availability:
        book.stock > 0
          ? "https://schema.org/InStock"
          : "https://schema.org/OutOfStock",
      url: `${baseUrl}/books/${book.slug}`,
    },
  };

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Trang chủ",
        item: baseUrl,
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "Sách",
        item: `${baseUrl}/books`,
      },
      {
        "@type": "ListItem",
        position: 3,
        name: book.title,
        item: `${baseUrl}/books/${book.slug}`,
      },
    ],
  };

  return (
    <div className="max-w-6xl mx-auto px-4 py-10">

      {/* JSON-LD schema */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(structuredData),
        }}
      />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(breadcrumbSchema),
        }}
      />

      {/* Breadcrumb */}
      <div className="text-sm text-gray-400 mb-6">
        <Link href="/">Home</Link> /{" "}
        <Link href="/books">Books</Link> / {book.title}
      </div>

      <div className="grid md:grid-cols-2 gap-12">

        {/* Image */}
        <div className="space-y-4">
          <div className="relative aspect-3/4 bg-gray-50 rounded-xl overflow-hidden">
            <Image
              src={cover?.url ?? "/no-image.png"}
              alt={`${book.title} book cover`}
              fill
              priority
              className="object-contain p-6"
            />
          </div>

          <div className="flex gap-3">
            {book.images.slice(0, 4).map((img) => (
              <div
                key={img.url}
                className="relative w-16 h-20 border rounded-md overflow-hidden"
              >
                <Image
                  src={img.url}
                  alt={`${book.title} image`}
                  fill
                  className="object-cover"
                />
              </div>
            ))}
          </div>
        </div>

        {/* Info */}
        <div className="space-y-5">

          <h1 className="text-3xl font-bold">{book.title}</h1>

          <p className="text-gray-600">
            Tác giả: {book.author.name}
          </p>

          <Link
            href={`/categories/${book.category.slug}`}
            className="inline-block text-sm bg-blue-50 text-blue-600 px-3 py-1 rounded-full"
          >
            {book.category.name}
          </Link>

          {/* rating */}
          <div className="flex items-center gap-2">

            <div className="flex text-yellow-500">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star
                  key={i}
                  size={20}
                  className={
                    i < Math.round(avgRating)
                      ? "fill-yellow-500 text-yellow-500"
                      : "text-gray-300"
                  }
                />
              ))}
            </div>

            <span className="text-sm text-gray-500">
              {avgRating.toFixed(1)} / 5 ({reviews.length} reviews)
            </span>

          </div>

          {/* price */}
          <div className="flex items-center gap-3">

            {book.salePrice ? (
              <>
                <span className="text-2xl font-bold text-red-600">
                  {formatPrice(book.salePrice)}
                </span>

                <span className="line-through text-gray-400">
                  {formatPrice(book.price)}
                </span>
              </>
            ) : (
              <span className="text-2xl font-bold">
                {formatPrice(book.price)}
              </span>
            )}

          </div>

          {book.description && (
            <p className="text-gray-600 leading-relaxed line-clamp-4">
              {book.description}
            </p>
          )}

          {/* buttons */}
          <div className="flex gap-4 pt-2">

            <AddToCartButton bookId={book.id} />


          </div>

          {/* stock */}
          <p className="text-sm text-gray-500">
            {book.stock > 0
              ? `In stock (${book.stock})`
              : "Out of stock"}
          </p>

        </div>

      </div>

      <BookTabs book={book}>
        <div className="space-y-8">

          {hasPurchased && userId ? (
            <ReviewForm
              book={book}
              userReview={userReview}
            />
          ) : (
            <p className="text-sm text-gray-500">
              Bạn cần mua sách này trước khi có thể viết đánh giá.
            </p>
          )}

          <ReviewList
            reviews={reviews}
            userId={userId}
            slug={book.slug}
          />

        </div>
      </BookTabs>

      <RelatedBooks
        categoryId={book.categoryId}
        currentBookId={book.id}
      />

    </div>
  );
}