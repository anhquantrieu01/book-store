"use client";

import { useState } from "react";
import { Book } from "@/generated/prisma/client";

type Props = {
  book: Book;
  children?: React.ReactNode;
};

export default function BookTabs({ book, children }: Props) {

  const [active, setActive] = useState<
    "description" | "details" | "reviews"
  >("description");

  const tabs = [
    { id: "description", label: "Mô tả" },
    { id: "details", label: "Chi tiết" },
    { id: "reviews", label: "Bình luận" },
  ] as const;

  return (
    <div className="mt-16">

      <div className="flex gap-8 border-b">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActive(tab.id)}
            className={`relative pb-3 text-sm font-medium
            ${active === tab.id
                ? "text-blue-600"
                : "text-gray-400 hover:text-gray-600"
              }`}
          >
            {tab.label}

            {active === tab.id && (
              <span className="absolute left-0 bottom-0 h-0.5 w-full bg-blue-600" />
            )}
          </button>
        ))}
      </div>

      <div className="pt-6 max-w-3xl text-gray-600 leading-relaxed">

        {active === "description" && (
          <p>{book.description ?? "No description available."}</p>
        )}

        {active === "details" && (
          <div className="space-y-2 text-sm">
            <p>Lượt bán: {book.sold}</p>
          </div>
        )}

        {active === "reviews" && children}

      </div>
    </div>
  );
}