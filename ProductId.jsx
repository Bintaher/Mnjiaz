export default function ProductDetail() {
  return (
    <div className="min-h-screen bg-gray-50">
      <div className="container mx-auto px-4 py-8">
        <div className="flex flex-col md:flex-row gap-8">
          {/* Product Image */}
          <div className="md:w-1/2">
            <div className="relative">
              <img
                src="https://via.placeholder.com/600x400"
                alt="Product Image"
                className="w-full h-auto rounded-lg shadow-lg"
              />
              <div className="absolute bottom-4 right-4 bg-white p-2 rounded-full shadow-md">
                <button className="text-2xl text-gray-600 hover:text-gray-800">
                  <span className="material-icons">zoom_in</span>
                </button>
              </div>
            </div>
            <div className="mt-4 grid grid-cols-4 gap-2">
              {Array(4).fill(0).map((_, index) => (
                <img
                  key={index}
                  src={`https://via.placeholder.com/100x100`}
                  alt={`Thumbnail ${index + 1}`}
                  className="w-full h-20 object-cover rounded cursor-pointer hover:opacity-80"
                />
              ))}
            </div>
          </div>

          {/* Product Info */}
          <div className="md:w-1/2">
            <h1 className="text-3xl font-bold text-gray-900">Premium Wireless Headphones</h1>
            <div className="flex items-center mt-2">
              <div className="flex">
                {[...Array(5)].map((_, i) => (
                  <span key={i} className="text-xl text-yellow-500">★</span>
                ))}
              </div>
              <span className="ml-2 text-gray-600">(42 reviews)</span>
            </div>

            <div className="mt-6">
              <span className="text-2xl font-bold text-green-600">$199.99</span>
              <span className="ml-2 text-lg text-gray-400 line-through">$249.99</span>
              <span className="ml-2 text-green-600">20% off</span>
            </div>

            <div className="mt-6">
              <h2 className="text-xl font-semibold text-gray-800">Description</h2>
              <p className="mt-2 text-gray-600">
                Experience unparalleled sound quality with our premium wireless headphones. Featuring advanced noise cancellation technology,
                these headphones provide crystal-clear audio for all your music, calls, and videos. The ergonomic design ensures maximum comfort
                during extended use, while the long-lasting battery keeps you going all day.
              </p>
            </div>

            <div className="mt-6">
              <h2 className="text-xl font-semibold text-gray-800">Select Options</h2>
              <div className="mt-4 grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-gray-700 mb-2">Color</label>
                  <select className="w-full p-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500">
                    <option>Black</option>
                    <option>White</option>
                    <option>Blue</option>
                  </select>
                </div>
                <div>
                  <label className="block text-gray-700 mb-2">Quantity</label>
                  <select className="w-full p-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500">
                    {[...Array(10)].map((_, i) => (
                      <option key={i}>{i + 1}</option>
                    ))}
                  </select>
                </div>
              </div>
            </div>

            <div className="mt-8 flex flex-col sm:flex-row gap-4">
              <button className="w-full sm:w-auto bg-green-600 hover:bg-green-700 text-white font-bold py-3 px-6 rounded-lg transition duration-300">
                Add to Cart
              </button>
              <button className="w-full sm:w-auto border border-gray-300 hover:border-gray-400 text-gray-700 font-bold py-3 px-6 rounded-lg transition duration-300">
                Buy Now
              </button>
              <button className="w-full sm:w-auto bg-white hover:bg-gray-50 text-gray-700 font-bold py-3 px-6 rounded-lg transition duration-300 border border-gray-200">
                <span className="material-icons mr-2">favorite_border</span>
                Save
              </button>
            </div>

            <div className="mt-8">
              <h2 className="text-xl font-semibold text-gray-800">Product Details</h2>
              <div className="mt-4 grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <p className="text-gray-600"><span className="font-semibold text-gray-800">Brand:</span> AudioPro</p>
                  <p className="text-gray-600"><span className="font-semibold text-gray-800">Model:</span> WH-1000XM4</p>
                  <p className="text-gray-600"><span className="font-semibold text-gray-800">Weight:</span> 250g</p>
                </div>
                <div>
                  <p className="text-gray-600"><span className="font-semibold text-gray-800">Battery Life:</span> Up to 30 hours</p>
                  <p className="text-gray-600"><span className="font-semibold text-gray-800">Connectivity:</span> Bluetooth 5.0</p>
                  <p className="text-gray-600"><span className="font-semibold text-gray-800">Warranty:</span> 2 years</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Product Description */}
        <div className="mt-12">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Product Description</h2>
          <div className="bg-white p-6 rounded-lg shadow">
            <p className="text-gray-700 mb-4">
              Our Premium Wireless Headphones combine cutting-edge technology with sleek design to deliver an exceptional audio experience.
              The advanced noise cancellation technology blocks out background noise, allowing you to immerse yourself in your music or
              focus on important calls without distractions.
            </p>
            <p className="text-gray-700 mb-4">
              The ergonomic design ensures a comfortable fit for extended listening sessions. The soft, plush ear cushions and adjustable
              headband provide all-day comfort, while the lightweight construction reduces ear fatigue. The headphones also feature
              intuitive touch controls for easy navigation of music and calls.
            </p>
            <p className="text-gray-700">
              With up to 30 hours of battery life, you can enjoy your headphones all day without worrying about running out of power.
              The quick charging feature provides 5 hours of playback with just a 10-minute charge, ensuring you're never without your music.
            </p>
          </div>
        </div>

        {/* Reviews */}
        <div className="mt-12">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Customer Reviews</h2>
          <div className="bg-white p-6 rounded-lg shadow">
            <div className="flex justify-between items-center mb-6">
              <div className="flex items-center">
                <span className="text-3xl text-yellow-500">★</span>
                <span className="text-3xl text-yellow-500">★</span>
                <span className="text-3xl text-yellow-500">★</span>
                <span className="text-3xl text-yellow-500">★</span>
                <span className="text-3xl text-yellow-500">★</span>
                <span className="ml-2 text-gray-700">4.8 out of 5</span>
              </div>
              <button className="bg-green-600 hover:bg-green-700 text-white font-bold py-2 px-4 rounded-lg transition duration-300">
                Write a Review
              </button>
            </div>

            <div className="space-y-6">
              {[...Array(3)].map((_, index) => (
                <div key={index} className="border-b border-gray-200 pb-6">
                  <div className="flex justify-between items-center">
                    <div className="flex items-center">
                      <img
                        src="https://via.placeholder.com/40"
                        alt="User"
                        className="w-10 h-10 rounded-full"
                      />
                      <div className="ml-3">
                        <h3 className="font-semibold text-gray-900">John Doe</h3>
                        <div className="flex items-center">
                          {[...Array(5)].map((_, i) => (
                            <span key={i} className="text-yellow-500">★</span>
                          ))}
                        </div>
                      </div>
                    </div>
                    <span className="text-gray-500 text-sm">2 days ago</span>
                  </div>
                  <p className="mt-3 text-gray-700">
                    These headphones are amazing! The sound quality is incredible, and the noise cancellation is the best I've ever experienced.
                    They're also very comfortable to wear for long periods. Highly recommended!
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}