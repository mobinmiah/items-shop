import Link from "next/link";
import Image from "next/image";

const API_URL = process.env.NEXT_PUBLIC_API_URL;

export default async function ItemDetail({ params }) {
  const { id } = params;

  let item;
  try {
    const res = await fetch(`${API_URL}/api/items/${id}`, {
      cache: "no-store",
    });

    if (!res.ok) {
      throw new Error("Failed to fetch item");
    }

    item = await res.json();
  } catch (error) {
    console.error("Failed to fetch item:", error);
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-red-600">
            Error loading item
          </h1>
          <p className="text-gray-600 mt-2">
            The item could not be found or loaded.
          </p>
          <Link
            href="/items"
            className="mt-4 inline-block px-6 py-3 rounded-lg bg-black text-white font-semibold hover:bg-gray-800 transition"
          >
            Back to Items
          </Link>
        </div>
      </div>
    );
  }

  return (
    <section className="min-h-screen bg-gray-50 py-16">
      <div className="max-w-4xl mx-auto px-6">
        <div className="mb-6">
          <Link
            href="/items"
            className="inline-flex items-center text-gray-600 hover:text-gray-900 font-medium"
          >
            ← Back to Items
          </Link>
        </div>

        <div className="bg-white rounded-2xl shadow-lg overflow-hidden">
          <div className="relative h-96 w-full">
            <Image
              src={item.image}
              alt={item.name}
              fill
              className="object-cover"
              unoptimized
            />
          </div>

          <div className="p-8">
            <div className="flex flex-wrap justify-between items-start gap-4 mb-4">
              <h1 className="text-4xl font-extrabold text-gray-900">
                {item.name}
              </h1>
              <span className="text-3xl font-extrabold text-gray-900">
                ${item.price}
              </span>
            </div>

            <div className="flex items-center gap-4 mb-6">
              <span className="px-3 py-1 rounded-full bg-gray-100 text-gray-600 text-sm font-semibold">
                {item.category}
              </span>
            </div>

            <div className="max-w-none mb-8">
              <h2 className="text-xl font-bold text-gray-900 mb-3">
                Description
              </h2>
              <p className="text-gray-700 leading-relaxed">
                {item.description}
              </p>
            </div>

            <div className="flex gap-4">
              <button className="flex-1 px-6 py-4 rounded-lg bg-black text-white font-semibold hover:bg-gray-800 transition">
                Add to Cart
              </button>
              <button className="px-6 py-4 rounded-lg border border-gray-300 text-gray-700 font-semibold hover:bg-gray-50 transition">
                Contact Seller
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
