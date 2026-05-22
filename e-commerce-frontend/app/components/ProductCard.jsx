"use client";

import { useRouter } from "next/navigation";

export default function ProductCard({ product }) {
  const router = useRouter();

  return (
    <div className="bg-white rounded-xl overflow-hidden shadow-md hover:shadow-2xl transition duration-300">

      <img
        src={product.thumbnail}
        alt={product.title}
        className="h-56 w-full object-cover"
      />

      <div className="p-4">

        <h2 className="text-2xl font-bold text-blue-600">
          ${product.price}
        </h2>

        <h3 className="mt-2 text-black font-semibold text-lg">
          {product.title}
        </h3>

        <p className="text-sm text-gray-500 mt-2 line-clamp-2">
          {product.description}
        </p>

        <button
          onClick={() => router.push(`/Product/${product.id}`)}
          className="mt-4 w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700"
        >
          View Details
        </button>

      </div>

    </div>
  );
}