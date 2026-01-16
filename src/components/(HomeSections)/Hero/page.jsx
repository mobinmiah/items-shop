import Image from "next/image";
import Link from "next/link";

const Hero = () => {
  return (
    <section className="w-full bg-gray-50">
      <div className="max-w-7xl mx-auto px-6 py-20 flex flex-col-reverse lg:flex-row items-center gap-12">
        {/* Text Content */}
        <div className="flex-1 text-center lg:text-left">
          <h1 className="text-4xl lg:text-5xl font-extrabold leading-tight text-gray-900">
            Discover Amazing <span className="text-blue-600">Items</span>
          </h1>
          <p className="mt-6 text-gray-600 text-lg max-w-xl">
            Browse our curated collection of premium items. From modern
            furniture to elegant decor, find everything you need to transform
            your space.
          </p>
          <Link
            href="/items"
            className="inline-block mt-8 px-8 py-3 rounded-lg bg-black text-white font-semibold hover:bg-gray-800 transition"
          >
            Browse Items
          </Link>
        </div>

        {/* Image */}
        <div className="flex-1 flex justify-center">
          <Image
            src="/hero.png"
            alt="Hero Image"
            width={420}
            height={420}
            className="rounded-2xl shadow-xl"
            priority
          />
        </div>
      </div>
    </section>
  );
};

export default Hero;
