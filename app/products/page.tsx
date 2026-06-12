"use client";

import ProductCard from "@/components/ProductCard";
import { useProducts } from "@/hooks/useProducts";
import { useSearch } from "@/context/SearchContext";

export default function ProductsPage() {
  const {searchTerm} = useSearch();
  const { products, loading, error } =
  useProducts();
  if (loading) return <p>Loading...</p>;
  if (error) return <p>{error}</p>;

const filteredProducts = products.filter((product) =>
product.title.toLowerCase().includes(searchTerm.toLowerCase()))



  return (
    <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-6">
      {filteredProducts.map((product) => (
        <ProductCard
          key={product.id}
          product={product}
        />
      ))}
    </div>
  );
}