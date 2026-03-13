"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { useState } from "react";
import { Filter } from "lucide-react";
import { CategoryFilter } from "@/types";

export default function BookToolbar({
  categories,
}: {
  categories: CategoryFilter[];
}) {
  const router = useRouter();
  const params = useSearchParams();

  const [openFilter, setOpenFilter] = useState(false);

  const currentCategory = params.get("category") ?? "";
  const currentSort = params.get("sort") ?? "";

  function updateParam(key: string, value: string) {
    const newParams = new URLSearchParams(params.toString());

    if (value) newParams.set(key, value);
    else newParams.delete(key);

    newParams.set("page", "1");

    router.push(`/books?${newParams.toString()}`);
  }

  function clearFilters() {
    router.push("/books");
  }

  return (
    <div className="space-y-4">

      {/* Top Bar */}
      <div className="flex items-center justify-between border-b pb-3">

        {/* Mobile filter button */}
        <button
          onClick={() => setOpenFilter(!openFilter)}
          className="flex items-center gap-2 text-sm font-medium lg:hidden"
        >
          <Filter size={16} />
          Bộ lọc
        </button>

        {/* Sort */}
        <select
          value={currentSort}
          onChange={(e) => updateParam("sort", e.target.value)}
          className="border rounded-md px-3 py-1.5 text-sm bg-white"
        >
          <option value="">Mới</option>
          <option value="price_asc">Giá ↑</option>
          <option value="price_desc">Giá ↓</option>
        </select>

      </div>

      {/* Filters */}
      <div
        className={`space-y-4 ${
          openFilter ? "block" : "hidden"
        } lg:block`}
      >

        {/* Header */}
        <div className="flex items-center justify-between">
          <h3 className="text-sm font-semibold">Danh mục</h3>

          <button
            onClick={clearFilters}
            className="text-xs text-blue-600 hover:underline"
          >
            Xóa lọc
          </button>
        </div>

        {/* Category buttons */}
        <div className="flex flex-wrap gap-2">

          <button
            onClick={() => updateParam("category", "")}
            className={`px-3 py-1 rounded-full text-xs border ${
              currentCategory === ""
                ? "bg-blue-600 text-white border-blue-600"
                : "hover:bg-gray-100"
            }`}
          >
            Tất cả
          </button>

          {categories.map((c) => (
            <button
              key={c.id}
              onClick={() => updateParam("category", c.slug)}
              className={`px-3 py-1 rounded-full text-xs border ${
                currentCategory === c.slug
                  ? "bg-blue-600 text-white border-blue-600"
                  : "hover:bg-gray-100"
              }`}
            >
              {c.name}
            </button>
          ))}

        </div>

      </div>

    </div>
  );
}