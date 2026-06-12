import Image from "next/image";
import banners from "@/services/banners";
// import products from "@/data/products";

export default function Home() {
  const categories = [
    "Electronics",
    "Fashion",
    "Furniture",
    "Beauty",
    "Shoes",
    "Accessories",
  ];

  return (
    <div className="min-h-screen bg-gray-50">
     

      {/* Hero Carousel */}
      <section className="mx-auto mt-6 max-w-7xl px-6">
        <div className="flex snap-x gap-6 overflow-x-auto scroll-smooth rounded-3xl">
          {banners.map((banner) => (
            <div
              key={banner.id}
              className="relative h-[450px] min-w-full overflow-hidden rounded-3xl"
            >
              <Image
                src={banner.image}
                alt={banner.title}
                fill
                className="object-cover"
              />

              <div className="absolute inset-0 bg-black/40" />

              <div className="absolute left-10 top-1/2 max-w-lg -translate-y-1/2 text-white">
                <h2 className="mb-4 text-5xl font-bold leading-tight">
                  {banner.title}
                </h2>

                <p className="mb-6 text-lg text-gray-200">
                  {banner.subtitle}
                </p>

                <button className="rounded-2xl bg-white px-6 py-3 font-semibold text-black hover:bg-gray-200">
                  Shop Now
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Featured Products */}
      {/* <section className="mx-auto mt-14 max-w-7xl px-6 pb-16">
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {products.map((product) => (
            <div
              key={product.id}
              className="overflow-hidden rounded-3xl bg-white shadow-sm"
            >
              <div className="relative h-64 w-full">
                <Image
                  src={product.image}
                  alt={product.title}
                  fill
                  className="object-cover"
                />
              </div>

              <div className="p-5">
                <h3 className="mb-2 text-lg font-semibold">
                  {product.title}
                </h3>

                <div className="flex items-center justify-between">
                  <p className="text-xl font-bold text-indigo-600">
                    {product.price}
                  </p>

                  <button className="rounded-xl bg-indigo-600 px-4 py-2 text-sm text-white">
                    Add to Cart
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section> */}
    </div>
  );
}