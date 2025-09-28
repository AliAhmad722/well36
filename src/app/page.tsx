// src/app/page.tsx (Home Page)

export default function HomePage() {
  const products = [
    {
      id: 1,
      name: "Gaming Laptop",
      price: "$1200",
      image: "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&w=800&q=80",
    },
    {
      id: 2,
      name: "Smartphone Pro Max",
      price: "$999",
      image: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&w=800&q=80",
    },
    {
      id: 3,
      name: "Noise Cancelling Headphones",
      price: "$299",
      image: "https://images.unsplash.com/photo-1512499617640-c2f999098b2c?auto=format&fit=crop&w=800&q=80",
    },
    {
      id: 4,
      name: "Smartwatch 2.0",
      price: "$199",
      image: "https://images.unsplash.com/photo-1516574187841-cb9cc2ca948b?auto=format&fit=crop&w=800&q=80",
    },
  ];

  return (
    <main className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-r from-purple-600 to-blue-600 text-white py-20 px-6 text-center">
        <h1 className="text-5xl font-extrabold mb-4">Welcome to AI Store</h1>
        <p className="text-lg mb-6">Your one-stop shop for modern gadgets & tech.</p>
        <a
          href="#products"
          className="px-6 py-3 bg-white text-purple-700 font-semibold rounded-lg shadow-lg hover:bg-gray-100 transition"
        >
          Shop Now
        </a>
      </section>

      {/* Categories Section */}
      <section className="py-12 max-w-6xl mx-auto px-6">
        <h2 className="text-3xl font-bold text-center mb-8">Shop by Categories</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {["Laptops", "Mobiles", "Headphones", "Wearables"].map((cat, i) => (
            <div
              key={i}
              className="p-6 bg-white rounded-2xl shadow hover:shadow-lg text-center font-semibold cursor-pointer hover:scale-105 transition"
            >
              {cat}
            </div>
          ))}
        </div>
      </section>

      {/* Featured Products */}
      <section id="products" className="py-12 bg-gray-100">
        <div className="max-w-6xl mx-auto px-6">
          <h2 className="text-3xl font-bold text-center mb-8">Featured Products</h2>
          <div className="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
            {products.map((product) => (
              <div
                key={product.id}
                className="bg-white rounded-xl shadow-md hover:shadow-2xl overflow-hidden transition"
              >
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-56 object-cover"
                />
                <div className="p-4">
                  <h3 className="font-semibold text-lg">{product.name}</h3>
                  <p className="text-gray-600">{product.price}</p>
                  <button className="mt-4 w-full px-4 py-2 rounded-lg bg-purple-600 text-white font-medium hover:bg-purple-700 transition">
                    Add to Cart
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 text-center bg-gradient-to-r from-blue-600 to-purple-600 text-white">
        <h2 className="text-4xl font-extrabold mb-4">Ready to Upgrade?</h2>
        <p className="mb-6">Shop the latest gadgets today with exclusive discounts.</p>
        <a
          href="#products"
          className="px-8 py-3 bg-white text-blue-700 font-semibold rounded-lg shadow-lg hover:bg-gray-100 transition"
        >
          Start Shopping
        </a>
      </section>
    </main>
  );
}
