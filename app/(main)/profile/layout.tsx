import Link from "next/link";

export default function ProfileLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="max-w-7xl mx-auto px-4 py-8">

      {/* Mobile navigation */}
      <div className="md:hidden mb-6">

        <div className="flex gap-3 overflow-x-auto pb-2">

          <Link
            href="/profile"
            className="px-4 py-2 rounded-lg bg-blue-50 text-blue-700 whitespace-nowrap text-sm font-medium"
          >
            Trang cá nhân
          </Link>

          <Link
            href="/profile/addresses"
            className="px-4 py-2 rounded-lg bg-blue-50 text-blue-700 whitespace-nowrap text-sm font-medium"
          >
            Địa chỉ
          </Link>

        </div>

      </div>

      <div className="grid md:grid-cols-[240px_1fr] gap-8">

        {/* Sidebar */}
        <aside className="hidden md:block">

          <div className="sticky top-24 bg-white border border-blue-100 rounded-2xl shadow-sm p-5">

            <h2 className="text-sm font-semibold text-blue-600 mb-4 uppercase tracking-wide">
              Tài khoản
            </h2>

            <nav className="space-y-2">

              <Link
                href="/profile"
                className="block px-3 py-2 rounded-lg text-gray-700 hover:bg-blue-50 hover:text-blue-700 transition"
              >
                Trang cá nhân
              </Link>

              <Link
                href="/profile/addresses"
                className="block px-3 py-2 rounded-lg text-gray-700 hover:bg-blue-50 hover:text-blue-700 transition"
              >
                Địa chỉ
              </Link>

            </nav>

          </div>

        </aside>

        {/* Content */}
        <main className="bg-white border border-blue-100 rounded-2xl shadow-sm p-6 md:p-8">

          {children}

        </main>

      </div>

    </div>
  );
}