import Link from "next/link";
import { ShoppingCart } from "lucide-react";
import MobileMenu from "./MobileMenu";
import { UserAvatar } from "./UserAvatar";
import { prisma } from "@/lib/prisma";
import BookSearch from "@/components/books/BookSearch";
import { auth } from "@/auth";
export default async function Header() {
  const categories = await prisma.category.findMany({
    where: {
      parentId: null,
    },
    include: {
      children: true,
    },
  });

  const session = await auth();

  let cartCount = 0;

if (session?.user?.id) {
  const items = await prisma.cartItem.findMany({
    where: {
      cart: {
        userId: session.user.id,
      },
    },
    select: {
      quantity: true,
    },
  });

  cartCount = items.reduce((sum, i) => sum + i.quantity, 0);
}

  return (
    <>
      <header className="w-full border-b bg-white sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4">

          {/* Top bar */}
          <div className="flex items-center justify-between h-16 gap-6">

            <MobileMenu categories={categories} />

            <Link href="/" className="text-2xl font-bold text-blue-600">
              BookStore
            </Link>

            {/* Search */}
            <div className="hidden md:flex flex-1 max-w-xl">
              <BookSearch />
            </div>

            {/* Right */}
            <div className="flex items-center gap-6">

              <UserAvatar />

              <Link
                href="/cart"
                className="relative text-gray-700 hover:text-blue-600"
              >
                <ShoppingCart size={22} />

                {cartCount > 0 && (
                  <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs px-1.5 rounded-full animate-pulse">
                    {cartCount}
                  </span>
                )}
              </Link>

            </div>
          </div>

          {/* Menu desktop */}
          <nav className="hidden md:flex gap-8 py-3 text-sm font-medium text-gray-700">

            <Link href="/" className="hover:text-blue-600">
              Trang chủ
            </Link>

            <Link href="/books" className="hover:text-blue-600">
              Tất cả sách
            </Link>

            {/* CATEGORY DROPDOWN */}
            <div className="relative group">

              <span className="cursor-pointer hover:text-blue-600">
                Danh mục
              </span>

              <div className="absolute left-0 top-full hidden group-hover:block bg-white shadow-lg border rounded-lg w-56 py-2">

                {categories.map((cat) => (
                  <div key={cat.id} className="relative group/item">

                    <Link
                      href={`/books?category=${cat.slug}`}
                      className="block px-4 py-2 hover:bg-gray-100"
                    >
                      {cat.name}
                    </Link>

                    {/* CHILDREN */}
                    {cat.children.length > 0 && (
                      <div className="absolute left-full top-0 hidden group-hover/item:block bg-white border shadow-lg rounded-lg w-56 py-2">

                        {cat.children.map((child) => (
                          <Link
                            key={child.id}
                            href={`/books?category=${child.slug}`}
                            className="block px-4 py-2 hover:bg-gray-100"
                          >
                            {child.name}
                          </Link>
                        ))}

                      </div>
                    )}

                  </div>
                ))}

              </div>

            </div>


          </nav>

        </div>
      </header>
    </>
  );
}