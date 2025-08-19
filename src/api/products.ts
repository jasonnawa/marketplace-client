import client from "./api-client";
import qs from "qs";

export interface ProductQueryParams {
  page: number;
  limit?: number;
  search?: string;
  category: string[];
  minPrice: number;
  maxPrice: number;
}
export const allCategories = ["electronics", "clothing", "home", "books", "beauty", "sports"]

export interface Pagination {
  page: number;
  total: number;
  limit: number;
  totalPages: number;
}

export interface ProductDto {
  id: number;
  name: string;
  description: string;
  price: number;
  stock: number;
  category: string;
  images: string[];
}

export const getProducts = async (params?: ProductQueryParams) => {
  const res = await client.get("/products", {
    params,
    paramsSerializer: (params) =>
      qs.stringify(params, { arrayFormat: "repeat" }),
  });
  return res.data;
};

export const getProductById = async (id: number | string) => {
  const res = await client.get(`/products/${id}`);
  return res.data;
};
