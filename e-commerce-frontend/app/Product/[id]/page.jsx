import { getSingleProduct } from "../../services/api";

export default async function ProductDetails({ params }) {

  const resolvedParams = await params;

  const product = await getSingleProduct(resolvedParams.id);

  if (!product) {
    return (
      <div className="h-screen flex items-center justify-center text-3xl font-bold">
        Product Not Found
      </div>
    );
  }

  return (
    <div className="bg-gray-100 min-h-screen py-10">

      <div className="max-w-6xl mx-auto bg-white rounded-2xl shadow-lg overflow-hidden grid md:grid-cols-2 gap-10 p-6">

        {/* LEFT SIDE */}

        <div>

          <img
            src={product.thumbnail}
            alt={product.title}
            className="w-full h-[450px] object-cover rounded-xl"
          />

          <div className="flex gap-3 mt-4 overflow-x-auto">

            {product.images.map((img, index) => (
              <img
                key={index}
                src={img}
                alt=""
                className="w-24 h-24 object-cover rounded-lg border"
              />
            ))}

          </div>

        </div>

        {/* RIGHT SIDE */}

        <div>

          <h1 className="text-4xl text-black font-bold">
            {product.title}
          </h1>

          <h2 className="text-3xl text-green-600 font-bold mt-4">
            ${product.price}
          </h2>

          <p className="text-gray-600 mt-6 leading-7">
            {product.description}
          </p>

        </div>

      </div>

    </div>
  );
}