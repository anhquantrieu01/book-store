"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { Search } from "lucide-react";
import { useState } from "react";

export default function BookSearch() {
  const router = useRouter();
  const params = useSearchParams();

  const [query, setQuery] = useState(params.get("q") ?? "");

  function handleSearch(e: React.FormEvent) {
    e.preventDefault();

    const newParams = new URLSearchParams(params.toString());

    if (query.trim()) {
      newParams.set("q", query.trim());
    } else {
      newParams.delete("q");
    }

    newParams.set("page", "1");

    const queryString = newParams.toString();
    router.push(`/books${queryString ? `?${queryString}` : ""}`);
  }

  function handleChange(e: React.ChangeEvent<HTMLInputElement>) {
    const value = e.target.value;
    setQuery(value);

    // nếu xóa hết chữ → xóa param q
    if (value === "") {
      const newParams = new URLSearchParams(params.toString());
      newParams.delete("q");

      const queryString = newParams.toString();
      router.push(`/books${queryString ? `?${queryString}` : ""}`);
    }
  }

  return (
    <form
      onSubmit={handleSearch}
      className="flex w-full border rounded-lg overflow-hidden bg-white"
    >
      <input
        value={query}
        onChange={handleChange}
        placeholder="Tìm sách..."
        className="flex-1 px-4 py-2 text-sm outline-none"
      />

      <button
        type="submit"
        className="px-4 bg-blue-600 text-white hover:bg-blue-700 flex items-center"
      >
        <Search size={18} />
      </button>
    </form>
  );
}