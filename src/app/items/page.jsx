import Link from "next/link";
import Image from "next/image";

const API_URL = process.env.NEXT_PUBLIC_API_URL;

async function getItems() {
  try {
    const res = await fetch(`${API_URL}/api/items`, {
      cache: "no-store",
    });

    if (!res.ok) {
      throw new Error("Failed to fetch items");
    }

    return res.json();
  } catch (error) {
    console.error("Error fetching items:", error);
    return [];
  }
}

export default async function Items() {
  const items = await getItems();

  return (
    <section className="min-h-screen bg-gray-50 py-16">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-12">
          <h1 className="text-4xl font-extrabold text-gray-900">Our Items</h1>

          <Link
            href="/add-item"
            className="px-6 py-3 rounded-lg bg-black text-white font-semibold hover:bg-gray-800 transition"
          >
            Add New Item
          </Link>
        </div>

        {/* Empty State */}
        {items.length === 0 ? (
          <div className="text-center py-24">
            <p className="text-lg text-gray-500">
              No items available. Add your first item!
            </p>
          </div>
        ) : (
          /* Items Grid */
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {items.map((item) => (
              <Link href={`/items/${item.id}`} key={item.id}>
                <div className="group rounded-2xl overflow-hidden border bg-white hover:shadow-xl transition duration-300">
                  {/* Image */}
                  <div className="relative h-64 overflow-hidden">
                    <Image
                      src={item.image}
                      alt={item.name}
                      fill
                      className="object-cover group-hover:scale-105 transition-transform duration-300"
                      unoptimized
                    />
                  </div>

                  {/* Content */}
                  <div className="p-6">
                    <h2 className="text-xl font-bold text-gray-900 mb-2">
                      {item.name}
                    </h2>

                    <p className="text-sm text-gray-600 line-clamp-2 mb-4">
                      {item.description}
                    </p>

                    <div className="flex justify-between items-center">
                      <span className="px-3 py-1 rounded-full bg-gray-100 text-gray-600 text-xs font-semibold">
                        {item.category}
                      </span>

                      <span className="text-xl font-extrabold text-gray-900">
                        ${item.price}
                      </span>
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
