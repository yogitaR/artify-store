import React from 'react'
import { Product } from '@/types/product';

export const useProductSearch = (
  products: Product[],
  searchTerm: string
) => {
  return products.filter((product) =>
    product.title
      .toLowerCase()
      .includes(searchTerm.toLowerCase())
  );
};