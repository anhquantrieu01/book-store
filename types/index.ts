import {
  Author,
  Book,
  BookImage,
  CartItem,
  Prisma,
  Review,
  User,
} from "@/generated/prisma/client";
export type BookExpanded = Prisma.BookGetPayload<{
  include: {
    images: true;
    author: true;
  };
}>;

export type SearchParams = {
  page?: string;
  q?: string;
  category?: string;
  author?: string;
  min?: string;
  max?: string;
  sort?: string;
};

export type CategoryFilter = Prisma.CategoryGetPayload<{
  select: {
    id: true;
    name: true;
    slug: true
  };
}>;
export type CategoryWithChildren = Prisma.CategoryGetPayload<{
  include: {
    children: true;
  };
}>;

export type AuthorFilter = Prisma.AuthorGetPayload<{
  select: {
    id: true;
    name: true;
  };
}>;

export type BookCard = Prisma.BookGetPayload<{
  select: {
    id: true;
    title: true;
    slug: true;
    price: true;
    salePrice: true;

    author: {
      select: {
        name: true;
      };
    };

    images: {
      where: { isCover: true };
      take: 1;
      select: {
        url: true;
        alt: true;
      };
    };
  };
}>;

export type CartItemWithBook = CartItem & {
  book: Book & {
    images: BookImage[];
    author: Author;
  };
};

export type ReviewWithUser = Review & {
  user: User;
};
