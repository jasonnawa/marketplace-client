import { create } from "zustand";
import type { ProductDto, ProductQueryParams } from "../products";
import type { Pagination } from "../products";
interface ProductState {
    products: ProductDto[];
    selectedProduct: ProductDto | null;
    setProducts: (products: ProductDto[]) => void;
    selectProduct: (product: ProductDto) => void;
    clearSelectedProduct: () => void;
    paginationQuery: ProductQueryParams;
    pagination: Pagination;
    setPagination: (pagination: Pagination) => void; 
    setPaginationQuery: (query: ProductQueryParams) => void;
}  


export const useProductStore = create<ProductState>((set) => ({
    products: [],
    selectedProduct: null,
    paginationQuery: {
        page: 1,
        limit: 10,
        minPrice: 0,
        maxPrice: 10000000,
        category: [],
        search: "",
    },
    pagination: {
        page: 1,
        total: 0,
        limit: 10,
        totalPages: 1,
    },
    setProducts: (products) => set({ products }),
    setPagination: (pagination: Pagination) => set({ pagination }),
    setPaginationQuery: (query: ProductQueryParams) => set({ paginationQuery: query }),
    selectProduct: (product) => set({ selectedProduct: product }),
    clearSelectedProduct: () => set({ selectedProduct: null }),
}));
