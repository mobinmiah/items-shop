import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";

async function getItem(id) {
  try {
    const res = await fetch(`http://localhost:5000/api/items/${id}`, {
      cache: "no-store",
    });
console.log("Fetching item with id:", id);
console.log("URL:", `http://localhost:5000/api/items/${id}`);

    if (!res.ok) return null;
    return res.json();
  } catch (error) {
    console.error("Error fetching item:", error);
    return null;
  }
}

export default async function ItemDetails({ params: paramsPromise }) {
  const params = await paramsPromise;
  const { id } = params;

  const item = await getItem(id);

  if (!item) notFound();
  return (
    <section className="min-h-screen bg-gray-50 py-16">
      <div className="max-w-7xl mx-auto px-6">
        {/* Back Button */}
        <Link
          href="/items"
          className="inline-block mb-10 text-sm font-semibold text-gray-600 hover:text-black transition"
        >
          ← Back to Items
        </Link>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Image */}
          <div className="relative h-105 lg:h-150 rounded-2xl overflow-hidden shadow-lg">
            <Image
              src={item.image}
              alt={item.name}
              fill
              className="object-cover"
              unoptimized
              priority
            />
          </div>

          {/* Info */}
          <div className="flex flex-col justify-between">
            <div>
              <span className="inline-block mb-3 px-3 py-1 rounded-full bg-gray-100 text-gray-600 text-xs font-semibold">
                {item.category}
              </span>

              <h1 className="text-4xl font-extrabold text-gray-900 mb-4">
                {item.name}
              </h1>

              <p className="text-3xl font-bold text-gray-900 mb-8">
                ${item.price}
              </p>

              <div className="border-t border-gray-200 pt-6 mb-6">
                <h2 className="text-xl font-semibold mb-3">Description</h2>
                <p className="text-gray-600 leading-relaxed">
                  {item.description}
                </p>
              </div>

              <div className="border-t border-gray-200 pt-6">
                <h2 className="text-xl font-semibold mb-4">Details</h2>
                <div className="space-y-3 text-sm text-gray-600">
                  <div className="flex justify-between">
                    <span className="font-medium text-gray-900">Item ID</span>
                    <span>#{item.id}</span>
                  </div>

                  <div className="flex justify-between">
                    <span className="font-medium text-gray-900">Category</span>
                    <span>{item.category}</span>
                  </div>

                  <div className="flex justify-between">
                    <span className="font-medium text-gray-900">Price</span>
                    <span>${item.price}</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Actions */}
            <div className="mt-10 flex gap-4">
              <button className="flex-1 py-3 rounded-lg bg-black text-white font-semibold hover:bg-gray-800 transition">
                Add to Cart
              </button>

              <button className="flex-1 py-3 rounded-lg border border-gray-300 text-gray-900 font-semibold hover:bg-gray-100 transition">
                Add to Wishlist
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
