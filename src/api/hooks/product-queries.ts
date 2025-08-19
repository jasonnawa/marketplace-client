import { useMutation } from "@tanstack/react-query";
import { getProducts, getProductById } from "../products";
import { useProductStore } from "../stores/product-store";
import { toast } from "sonner";


export const useGetProducts = () => {
    const setProducts = useProductStore((s) => s.setProducts);
    const setPagination = useProductStore((s) => s.setPagination);

    return useMutation({
        mutationFn: getProducts,
        onSuccess: (response) => {
            if (response.success) {
                setProducts(response.data.products);
                setPagination(response.data.pagination);
                toast.success(response.message || "Products fetched successfully");
            } else {
                console.error(response.message);
                toast.error(response.message || "Failed to fetch products");
            }
        },
        onError: (err: any) => {
            toast.error(err?.response?.data?.message || "Could not fetch products");
            console.error(err?.response?.data?.message || "Could not fetch products");
        }
    });
};

export const useGetProductById = (id: number) => {
    const selectProduct = useProductStore((s) => s.selectProduct);
    const clearSelectedProduct = useProductStore((s) => s.clearSelectedProduct);

    return useMutation({
        mutationFn: () => getProductById(id),
        onSuccess: (response) => {
            if (response.success) {
                selectProduct(response.data.product);
                toast.success(response.message || "Product fetched successfully");
            } else {
                console.error(response.message);
                toast.error(response.message || "Failed to fetch product details");
            }
        },
        onError: (err: any) => {
            toast.error(err?.response?.data?.message || "Could not fetch product details");
            console.error(err?.response?.data?.message || "Could not fetch product details");
            clearSelectedProduct();
        }
    });
}