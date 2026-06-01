export default function CartPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      <div className="container mx-auto px-4 py-8">
        <h1 className="text-3xl font-bold text-green-700 mb-8">Your Shopping Cart</h1>

        <div className="bg-white rounded-lg shadow-md p-6 mb-8">
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-green-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-green-700 uppercase tracking-wider">Product</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-green-700 uppercase tracking-wider">Price</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-green-700 uppercase tracking-wider">Quantity</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-green-700 uppercase tracking-wider">Total</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-green-700 uppercase tracking-wider">Action</th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                <tr>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center">
                      <div className="flex-shrink-0 h-12 w-12">
                        <img className="h-12 w-12 rounded-md object-cover" src="https://via.placeholder.com/150" alt="Product image" />
                      </div>
                      <div className="ml-4">
                        <div className="text-sm font-medium text-gray-900">Premium Headphones</div>
                        <div className="text-sm text-gray-500">Wireless Bluetooth</div>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className="text-sm text-gray-900">$199.99</span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center">
                      <button className="bg-gray-200 hover:bg-gray-300 text-gray-800 font-medium py-1 px-2 rounded-l">
                        -
                      </button>
                      <input
                        type="text"
                        value="1"
                        className="w-12 text-center border border-gray-300 rounded-none"
                      />
                      <button className="bg-gray-200 hover:bg-gray-300 text-gray-800 font-medium py-1 px-2 rounded-r">
                        +
                      </button>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className="text-sm font-medium text-gray-900">$199.99</span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                    <button className="text-green-600 hover:text-green-900">Remove</button>
                  </td>
                </tr>
                <tr>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center">
                      <div className="flex-shrink-0 h-12 w-12">
                        <img className="h-12 w-12 rounded-md object-cover" src="https://via.placeholder.com/150" alt="Product image" />
                      </div>
                      <div className="ml-4">
                        <div className="text-sm font-medium text-gray-900">Smart Watch</div>
                        <div className="text-sm text-gray-500">Fitness Tracker</div>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className="text-sm text-gray-900">$249.99</span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center">
                      <button className="bg-gray-200 hover:bg-gray-300 text-gray-800 font-medium py-1 px-2 rounded-l">
                        -
                      </button>
                      <input
                        type="text"
                        value="2"
                        className="w-12 text-center border border-gray-300 rounded-none"
                      />
                      <button className="bg-gray-200 hover:bg-gray-300 text-gray-800 font-medium py-1 px-2 rounded-r">
                        +
                      </button>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className="text-sm font-medium text-gray-900">$499.98</span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                    <button className="text-green-600 hover:text-green-900">Remove</button>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-md p-6">
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-xl font-semibold text-gray-900">Order Summary</h2>
            <button className="text-green-600 hover:text-green-900 text-sm font-medium">
              Apply Coupon
            </button>
          </div>

          <div className="border-t border-gray-200 pt-4">
            <div className="flex justify-between text-sm text-gray-600 mb-2">
              <span>Subtotal</span>
              <span>$699.97</span>
            </div>
            <div className="flex justify-between text-sm text-gray-600 mb-2">
              <span>Shipping</span>
              <span>$0.00</span>
            </div>
            <div className="flex justify-between text-sm text-gray-600 mb-2">
              <span>Tax</span>
              <span>$63.00</span>
            </div>
            <div className="flex justify-between text-lg font-bold text-gray-900 pt-4 border-t border-gray-200">
              <span>Total</span>
              <span>$762.97</span>
            </div>
          </div>

          <div className="mt-6">
            <button className="w-full bg-green-700 hover:bg-green-800 text-white font-bold py-3 px-4 rounded-md transition duration-300">
              Proceed to Checkout
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}