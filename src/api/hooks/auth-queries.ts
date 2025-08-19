import { useMutation } from "@tanstack/react-query";
import { login, registerFn } from "@/api/auth";
import { useAuthStore } from "../stores/auth-store";
import { useLocation, useNavigate } from "react-router-dom";
import { toast } from "sonner";
import { useCloneCart } from "./cart-queries";
import { useCartStore } from "../stores/cart-store";

export const useLogin = () => {
    const setAuth = useAuthStore((s) => s.setAuth);
    const navigate = useNavigate();
    const location = useLocation();

    const guestCart = useCartStore((s) => s.guestCartItems);
    const { mutate: cloneCart } = useCloneCart();

    // Get the previous location to redirect after login
    const from = (location.state as any)?.from?.pathname || "/";
    return useMutation({
        mutationFn: login,
        onSuccess: (response) => {
            if (response.success) {
                const { user, access_token } = response.data;
                setAuth(user, access_token);

                // If there are guest cart items, clone them to the user's cart
                if (guestCart.length > 0) {
                    cloneCart({ items: guestCart })
                }

                toast.success(response.message || "Login successful");
                //depending on data, navigate to home or cart for checkout
                navigate(from, { replace: true });

            } else {
                console.error(response.message);
                toast.error(response.message || "Login failed");
            }
        },
        onError: (err: any) => {
            toast.error(err?.response?.data?.message || "Could not register");
        }
    });
};

export const useRegister = () => {
    const navigate = useNavigate();
    const location = useLocation();

    return useMutation({
        mutationFn: registerFn,
        onSuccess: (response) => {
            if (response.success) {
                toast.success(response.message || "Account created 🎉");
                navigate("/login", { state: location.state });

            } else {
                toast.error(response.message || "Registration failed");
                console.error(response.message);
            }
        },
        onError: (err: any) => {
            toast.error(err?.response?.data?.message || "Could not register");
        },
    });
};
