"use client";

import { Menu, X, Search, ChevronDown } from "lucide-react";
import { useState } from "react";
import Link from "next/link";
import { CategoryWithChildren } from "@/types";
import BookSearch from "../books/BookSearch";
export default function MobileMenu({
  categories,
}: {
  categories: CategoryWithChildren[];
}) {

  const [open, setOpen] = useState(false);
  const [openCat, setOpenCat] = useState<string | null>(null);

  const toggleCategory = (id: string) => {
    setOpenCat(openCat === id ? null : id);
  };
  return (
    <div className="md:hidden">

      {/* Button */}
      <button onClick={() => setOpen(!open)}>
        {open ? <X size={26} /> : <Menu size={26} />}
      </button>

      {/* Mobile menu */}
      {open && (
        <div className="absolute left-0 top-16 w-full bg-white border-t shadow-md">

          {/* Search */}
          <div className="p-4">
            <BookSearch />
          </div>

          {/* Links */}
          <nav className="flex flex-col text-gray-700 text-sm">
            <Link href="/" className="px-4 py-3 border-t">Trang chủ</Link>
            <Link href="/books" className="px-4 py-3 border-t">Tất cả sách</Link>
            <div className="border-t">

              <div className="px-4 py-3 font-medium">
                Danh mục
              </div>

              {categories.map((cat) => (
                <div key={cat.id}>

                  {/* Parent */}
                  <button
                    onClick={() => toggleCategory(cat.id)}
                    className="flex justify-between items-center w-full px-4 py-3 hover:bg-gray-50"
                  >
                    {cat.name}
                    <ChevronDown size={16} />
                  </button>

                  {/* Children */}
                  {openCat === cat.id && (
                    <div className="bg-gray-50">

                      {cat.children.map((child) => (
                        <Link
                          key={child.id}
                          href={`/categories/${child.slug}`}
                          className="block px-8 py-2 text-gray-600"
                        >
                          {child.name}
                        </Link>
                      ))}

                    </div>
                  )}

                </div>
              ))}
            </div>
            <Link href="/categories" className="px-4 py-3 border-t">Danh mục</Link>
          </nav>

        </div>
      )}

    </div>
  );
}