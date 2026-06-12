import { Product } from "@/types/product";

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({
  product,
}: ProductCardProps) {
  return (
    <div className="border rounded-lg p-4">
      <img
        src={product.image}
        alt={product.title}
        className="h-40 w-full object-contain"
      />

      <h2 className="mt-3 font-semibold text-white">
        {product.title}
      </h2>

      <p className="text-lg font-bold text-white
      ">
        ₹{product.price}
      </p>
    </div>
  );
}