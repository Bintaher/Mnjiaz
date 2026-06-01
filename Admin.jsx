export default function AdminDashboard() {
  return (
    <div className="min-h-screen bg-gray-50">
      <div className="flex flex-col md:flex-row">
        {/* Sidebar */}
        <div className="md:w-64 bg-white shadow-md">
          <div className="p-4 border-b border-gray-200">
            <h1 className="text-xl font-bold text-green-700">Admin Dashboard</h1>
          </div>
          <nav className="p-4">
            <ul className="space-y-2">
              <li>
                <a href="#products" className="block px-4 py-2 text-gray-700 hover:bg-green-50 rounded">
                  Products
                </a>
              </li>
              <li>
                <a href="#orders" className="block px-4 py-2 text-gray-700 hover:bg-green-50 rounded">
                  Orders
                </a>
              </li>
              <li>
                <a href="#users" className="block px-4 py-2 text-gray-700 hover:bg-green-50 rounded">
                  User Accounts
                </a>
              </li>
              <li>
                <a href="#settings" className="block px-4 py-2 text-gray-700 hover:bg-green-50 rounded">
                  Settings
                </a>
              </li>
            </ul>
          </nav>
        </div>

        {/* Main Content */}
        <div className="flex-1 p-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
            <div className="bg-white p-4 rounded-lg shadow-md">
              <h2 className="text-lg font-semibold text-green-700 mb-2">Products</h2>
              <p className="text-gray-600">Manage your product catalog, inventory, and pricing.</p>
              <a href="#products" className="inline-block mt-4 px-4 py-2 bg-green-600 text-white rounded hover:bg-green-700">
                Go to Products
              </a>
            </div>
            <div className="bg-white p-4 rounded-lg shadow-md">
              <h2 className="text-lg font-semibold text-green-700 mb-2">Orders</h2>
              <p className="text-gray-600">View and manage customer orders and fulfillment.</p>
              <a href="#orders" className="inline-block mt-4 px-4 py-2 bg-green-600 text-white rounded hover:bg-green-700">
                Go to Orders
              </a>
            </div>
            <div className="bg-white p-4 rounded-lg shadow-md">
              <h2 className="text-lg font-semibold text-green-700 mb-2">User Accounts</h2>
              <p className="text-gray-600">Manage user accounts, permissions, and access.</p>
              <a href="#users" className="inline-block mt-4 px-4 py-2 bg-green-600 text-white rounded hover:bg-green-700">
                Go to User Accounts
              </a>
            </div>
          </div>

          <div className="bg-white p-6 rounded-lg shadow-md">
            <h2 className="text-xl font-bold text-green-700 mb-4">Recent Activity</h2>
            <div className="overflow-x-auto">
              <table className="min-w-full divide-y divide-gray-200">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Time</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Action</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Details</th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-200">
                  <tr>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">2026-06-01 10:30 AM</td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">Product Update</td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">Updated product ID #12345</td>
                  </tr>
                  <tr>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">2026-06-01 09:45 AM</td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">Order Processed</td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">Order #67890 fulfilled</td>
                  </tr>
                  <tr>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">2026-06-01 08:20 AM</td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">User Created</td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">New user account created</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}