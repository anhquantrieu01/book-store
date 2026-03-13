"use client"

import Link from "next/link"
import {
  LayoutDashboard,
  BookOpen,
  Users,
  ShoppingCart,
  Tag,
  X,
  Home
} from "lucide-react"
import { useSidebar } from "./SidebarProvider"

export default function AdminSidebar() {

  const { open, setOpen } = useSidebar()

  return (
    <>
      {/* overlay mobile */}
      {open && (
        <div
          className="fixed inset-0 bg-black/30 z-40 md:hidden"
          onClick={() => setOpen(false)}
        />
      )}

      <aside
        className={`
        fixed top-0 left-0 z-50
        w-64 h-screen
        bg-white border-r
        transform transition-transform
        ${open ? "translate-x-0" : "-translate-x-full"}
        md:translate-x-0
        `}
      >

        {/* header */}
        <div className="flex items-center justify-between p-6 border-b">
          <h2 className="text-xl font-bold text-blue-600">
            Admin Panel
          </h2>

          <button
            className="md:hidden"
            onClick={() => setOpen(false)}
          >
            <X size={22} />
          </button>
        </div>

        {/* menu */}
        <nav className="p-4 space-y-2 text-gray-700">
          <Link href="/" className="flex gap-3 px-3 py-2 rounded hover:bg-gray-100">
            <Home size={18} />
            Home Page
          </Link>
          <Link href="/dashboard" className="flex gap-3 px-3 py-2 rounded hover:bg-gray-100">
            <LayoutDashboard size={18} />
            Dashboard
          </Link>

          <Link href="/dashboard/books" className="flex gap-3 px-3 py-2 rounded hover:bg-gray-100">
            <BookOpen size={18} />
            Books
          </Link>

          <Link href="/dashboard/orders" className="flex gap-3 px-3 py-2 rounded hover:bg-gray-100">
            <ShoppingCart size={18} />
            Orders
          </Link>

          <Link href="/dashboard/users" className="flex gap-3 px-3 py-2 rounded hover:bg-gray-100">
            <Users size={18} />
            Users
          </Link>

          <Link href="/dashboard/categories" className="flex gap-3 px-3 py-2 rounded hover:bg-gray-100">
            <Tag size={18} />
            Categories
          </Link>
          <Link href="/dashboard/authors" className="flex gap-3 px-3 py-2 rounded hover:bg-gray-100">
            <Users size={18} />
            Author
          </Link>

        </nav>

      </aside>
    </>
  )
}