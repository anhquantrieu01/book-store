"use client"

import { Bell, Menu, User } from "lucide-react"
import { useSidebar } from "./SidebarProvider"

export default function AdminHeader() {

  const { setOpen } = useSidebar()

  return (
    <header className="h-16 bg-white border-b flex items-center justify-between px-4 md:px-6">

      <div className="flex items-center gap-3">

        <button
          className="md:hidden"
          onClick={() => setOpen(true)}
        >
          <Menu size={22} />
        </button>

        <h1 className="font-semibold text-lg">
          Admin Dashboard
        </h1>

      </div>

      <div className="flex items-center gap-4">

        <Bell size={20} />

        <div className="flex items-center gap-2">
          <User size={20} />
          <span className="hidden md:block text-sm">
            Admin
          </span>
        </div>

      </div>

    </header>
  )
}