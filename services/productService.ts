import apiClient from "./apiClient";
import { ENDPOINTS } from "./endpoints";
import { Product } from "@/types/product";

export const getProducts = async (): Promise<Product[]> => {
  const response = await apiClient.get<Product[]>(
    ENDPOINTS.PRODUCTS
  );

  return response.data;
};

export const getProductById = async (
  id: number
): Promise<Product> => {
  const response = await apiClient.get<Product>(
    ENDPOINTS.PRODUCT_DETAILS(id)
  );

  return response.data;
};