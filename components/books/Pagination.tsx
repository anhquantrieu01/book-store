"use client";

import { useRouter } from "next/navigation";
import { ChevronLeft, ChevronRight } from "lucide-react";

export default function Pagination({
  totalPages,
  currentPage,
  params,
}: {
  totalPages: number;
  currentPage: number;
  params: Record<string, string | undefined>;
}) {
  const router = useRouter();

  function goTo(p: number) {
    const newParams = new URLSearchParams();

    Object.entries(params).forEach(([key, value]) => {
      if (value) newParams.set(key, value);
    });

    newParams.set("page", p.toString());

    router.push(`/books?${newParams.toString()}`);
  }

  function getPages() {
    const pages: (number | string)[] = [];

    const start = Math.max(1, currentPage - 2);
    const end = Math.min(totalPages, currentPage + 2);

    if (start > 1) {
      pages.push(1);
      if (start > 2) pages.push("...");
    }

    for (let i = start; i <= end; i++) {
      pages.push(i);
    }

    if (end < totalPages) {
      if (end < totalPages - 1) pages.push("...");
      pages.push(totalPages);
    }

    return pages;
  }

  if (totalPages <= 1) return null;

  const pages = getPages();

  return (
    <div className="flex justify-center items-center gap-2 mt-10">

      {/* Prev */}
      <button
        onClick={() => goTo(currentPage - 1)}
        disabled={currentPage === 1}
        className="px-3 py-2 border rounded hover:bg-gray-100 disabled:opacity-40"
      >
        <ChevronLeft size={18} />
      </button>

      {pages.map((p, i) => {
        if (p === "...") {
          return (
            <span key={i} className="px-2 text-gray-500">
              ...
            </span>
          );
        }

        return (
          <button
            key={p}
            onClick={() => goTo(Number(p))}
            className={`px-3 py-2 border rounded ${
              p === currentPage
                ? "bg-blue-600 text-white border-blue-600"
                : "hover:bg-gray-100"
            }`}
          >
            {p}
          </button>
        );
      })}

      {/* Next */}
      <button
        onClick={() => goTo(currentPage + 1)}
        disabled={currentPage === totalPages}
        className="px-3 py-2 border rounded hover:bg-gray-100 disabled:opacity-40"
      >
        <ChevronRight size={18} />
      </button>

    </div>
  );
}