import { useMutation } from "@tanstack/react-query";
import { AddItemInCart, ReduceItemInCart, getCart, cloneCart } from "@/api/cart";
import { useCartStore } from "../stores/cart-store";
import { toast } from "sonner";



export const useAddToCart = () => {
    const setCart = useCartStore((s) => s.setCart);

    return useMutation({
        mutationFn: AddItemInCart,
        onSuccess: (response) => {
            if (response.success) {
                setCart(response.data.cart);
                toast.success(response.message || "Item added to cart");
            } else {
                console.error(response.message);
                toast.error(response.message || "Failed to add item to cart");
            }
        },
        onError: (err: any) => {
            console.error(err?.response?.data?.message || "Could not add item to cart");
            toast.error(err?.response?.data?.message || "Error adding item to cart");
        }
    });
};

export const useDecrementInCart = () => {
    const setCart = useCartStore((s) => s.setCart);

    return useMutation({
        mutationFn: ReduceItemInCart,
        onSuccess: (response) => {
            if (response.success) {
                setCart(response.data.cart);
                toast.success(response.message || "Item removed from cart");
            } else {
                console.error(response.message);
                toast.error(response.message || "Failed to remove item to cart");
            }
        },
        onError: (err: any) => {
            console.error(err?.response?.data?.message || "Could not remove item from cart");
            toast.error(err?.response?.data?.message || "Error removing item from cart");
        }
    });
};

export const getUserCart = () => {
    const setCart = useCartStore((s) => s.setCart);

    return useMutation({
        mutationFn: getCart,
        onSuccess: (response) => {
            if (response.success) {
                setCart(response.data.cart);
                toast.success(response.message || "Cart fetched successfully");
            } else {
                console.error(response.message);
                toast.error(response.message || "Failed to fetch cart");
            }
        },
        onError: (err: any) => {
            console.error(err?.response?.data?.message || "Could not fetch cart");
            toast.error(err?.response?.data?.message || "Error fetching cart");
        }
    });
}

export const useCloneCart = () => {
    const setCart = useCartStore((s) => s.setCart);

    return useMutation({
        mutationFn: cloneCart,
        onSuccess: (response) => {
            if (response.success) {
                setCart(response.data.cart);
                toast.success(response.message || "Cart cloned successfully");
            } else {
                console.error(response.message);
                toast.error(response.message || "Failed to clone cart");
            }
        },
        onError: (err: any) => {
            console.error(err?.response?.data?.message || "Could not clone cart");
            toast.error(err?.response?.data?.message || "Error cloning cart");
        }
    });
};