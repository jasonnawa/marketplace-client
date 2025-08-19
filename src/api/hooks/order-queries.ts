import { useMutation } from "@tanstack/react-query";
import { getOrders, checkout } from "../orders";
import { useOrderStore } from "../stores/order-store";
import { toast } from "sonner";
import { useNavigate } from "react-router-dom";
import { useCartStore } from "../stores/cart-store";



export const useFetchOrders = () => {
    const setOrders = useOrderStore((s) => s.setOrders);

    return useMutation({
        mutationFn: getOrders,
        onSuccess: (response) => {
            if (response.success) {
                setOrders(response.data.orders);
                //toast.success(response.message || "Orders fetched successfully");
            } else {
                console.error(response.message);
                toast.error(response.message || "Failed to fetch orders");
            }
        },
        onError: (err: any) => {
            console.error(err?.response?.data?.message || "Could not fetch orders");
            toast.error(err?.response?.data?.message || "Error fetching orders");
        }
    });
}

export const useCheckout = () => {
    const navigate = useNavigate();
    const clearCart = useCartStore((s) => s.clearCart);
    return useMutation({
        mutationFn: checkout,
        onSuccess: (response) => {
            if (response.success) {
                toast.success(response.message || "Checkout successful");

                // Clear cart after successful checkout
                clearCart();
                navigate("/orders");
            } else {
                console.error(response.message);
                toast.error(response.message || "Checkout failed");
            }
        },
        onError: (err: any) => {
            console.error(err?.response?.data?.message || "Could not complete checkout");
            toast.error(err?.response?.data?.message || "Error during checkout");
        }
    });
}