import { prisma } from "@/lib/prisma";
import Hero from "@/components/home/Hero";
import BestSellerSection from "@/components/home/BestSellerSection";
import NewArrivalSection from "@/components/home/NewArrivalSection";
import FlashSaleSection from "@/components/home/FlashSaleSection";
import CategoryBookSection from "@/components/home/CategoryBookSection";

export const revalidate = 604800

const bookSelect = {
  id: true,
  title: true,
  slug: true,
  price: true,
  salePrice: true,
  author: { select: { name: true } },
  category: { select: { name: true } },
  images: { select: { url: true, alt: true }, take: 1 },
};

export default async function HomePage() {

  const [bestSeller, newBooks, flashSale, skills, financialEconomics, family, history, science] = await Promise.all([

    prisma.book.findMany({
      orderBy: { sold: "desc" },
      take: 8,
      select: bookSelect,
    }),

    prisma.book.findMany({
      orderBy: { createdAt: "desc" },
      take: 8,
      select: bookSelect,
    }),

    prisma.book.findMany({
      where: { salePrice: { not: null } },
      take: 6,
      select: bookSelect,
      orderBy: {
        salePrice: "asc"
      }
    }),

    prisma.book.findMany({
      where: {
        category: {
          parent: {
            slug: "sach-tu-duy-ky-nang",
          },
        },
      },
      take: 8,
      select: bookSelect,
    }),

    prisma.book.findMany({
      where: {
        category: {
          parent: {
            slug: "sach-kinh-te-tai-chinh",
          },
        },
      },
      take: 8,
      select: bookSelect,
    }),

    prisma.book.findMany({
      where: {
        category: {
          parent: {
            slug: "tu-sach-gia-dinh",
          },
        },
      },
      take: 8,
      select: bookSelect,
    }),

    prisma.book.findMany({
      where: {
        category: {
          parent: {
            slug: "sach-lich-su-chinh-tri",
          },
        },
      },
      take: 8,
      select: bookSelect,
    }),
    prisma.book.findMany({
      where: {
        category: {
          parent: {
            slug: "sach-khoa-hoc-giao-duc",
          },
        },
      },
      take: 8,
      select: bookSelect,
    }),

  ]);

  return (
    <div className="space-y-16 pb-16 overflow-x-hidden">

      <Hero />

      <BestSellerSection books={bestSeller} />

      <FlashSaleSection books={flashSale} />

      <NewArrivalSection books={newBooks} />

      <CategoryBookSection
        title="Sách Tâm lý - Kỹ năng"
        books={skills}
        slug="sach-tu-duy-ky-nang"
        banner="/images/section1.png"
      />

      <CategoryBookSection
        title="Sách Kinh tế - Tài chính"
        books={financialEconomics}
        slug="sach-kinh-te-tai-chinh"
        banner="/images/section2.png"
      />

      <CategoryBookSection
        title="Sách Tư duy - Gia đình"
        books={family}
        slug="tu-sach-gia-dinh"
        banner="/images/section3.png"
      />

      <CategoryBookSection
        title="Sách Lịch sử - Chính trị"
        books={history}
        slug="sach-lich-su-chinh-tri"
        banner="/images/section4.png"
      />
      <CategoryBookSection
        title="Sách Khoa học - Giáo dục"
        books={science}
        slug="sach-khoa-hoc-giao-duc"
        banner="/images/section5.png"
      />

    </div>
  );
}