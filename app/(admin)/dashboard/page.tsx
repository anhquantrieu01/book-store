export default function AdminDashboard() {
  return (
    <div className="space-y-6">

      {/* Stats */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">

        <div className="bg-white p-5 rounded-lg shadow-sm border">
          <p className="text-sm text-gray-500">Total Books</p>
          <h3 className="text-2xl font-bold mt-2">1,245</h3>
        </div>

        <div className="bg-white p-5 rounded-lg shadow-sm border">
          <p className="text-sm text-gray-500">Orders</p>
          <h3 className="text-2xl font-bold mt-2">312</h3>
        </div>

        <div className="bg-white p-5 rounded-lg shadow-sm border">
          <p className="text-sm text-gray-500">Users</p>
          <h3 className="text-2xl font-bold mt-2">5,842</h3>
        </div>

        <div className="bg-white p-5 rounded-lg shadow-sm border">
          <p className="text-sm text-gray-500">Revenue</p>
          <h3 className="text-2xl font-bold mt-2">$12,420</h3>
        </div>

      </div>


      {/* Chart */}
      <div className="bg-white rounded-lg border p-6">
        <h2 className="font-semibold mb-4">Revenue Overview</h2>

        <div className="h-64 flex items-center justify-center text-gray-400">
          Chart here
        </div>
      </div>


      {/* Tables */}
      <div className="grid gap-6 lg:grid-cols-2">

        {/* Recent Books */}
        <div className="bg-white border rounded-lg p-6">

          <h2 className="font-semibold mb-4">
            Recent Books
          </h2>

          <div className="space-y-3">

            <div className="flex justify-between text-sm">
              <span>Atomic Habits</span>
              <span className="text-gray-500">$18</span>
            </div>

            <div className="flex justify-between text-sm">
              <span>Deep Work</span>
              <span className="text-gray-500">$22</span>
            </div>

            <div className="flex justify-between text-sm">
              <span>Clean Code</span>
              <span className="text-gray-500">$30</span>
            </div>

          </div>

        </div>


        {/* Recent Orders */}
        <div className="bg-white border rounded-lg p-6">

          <h2 className="font-semibold mb-4">
            Recent Orders
          </h2>

          <div className="space-y-3 text-sm">

            <div className="flex justify-between">
              <span>#10231</span>
              <span className="text-green-600">Completed</span>
            </div>

            <div className="flex justify-between">
              <span>#10230</span>
              <span className="text-yellow-600">Pending</span>
            </div>

            <div className="flex justify-between">
              <span>#10229</span>
              <span className="text-red-600">Cancelled</span>
            </div>

          </div>

        </div>

      </div>

    </div>
  );
}