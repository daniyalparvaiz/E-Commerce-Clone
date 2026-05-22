import Header from "./components/Header";
import Products from "./components/Products";

export default function Home() {
  return (
    <main className="bg-gray-100 min-h-screen">

      <Header />

      {/* Hero Section */}
      <section className="bg-blue-600 text-white py-20">
        <div className="max-w-7xl mx-auto px-4">

          <h1 className="text-5xl font-bold mb-4">
            Buy & Sell Anything
          </h1>

          <p className="text-lg">
            Cars, mobiles, bikes, electronics and much more.
          </p>

        </div>
      </section>

      <Products />

    </main>
  );
}