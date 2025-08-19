import { Button } from "@/components/ui/button";
import { useAuthStore } from "@/api/stores/auth-store";
import { useCartStore } from "@/api/stores/cart-store";
import { useAddToCart, useDecrementInCart } from "@/api/hooks/cart-queries";
import { toast } from "sonner";
import { useProductStore } from "@/api/stores/product-store";

type CartControlsProps = {
    productId: number;
    showCount?: boolean; 
};

export const CartControls = ({
    productId,
    showCount = true
}: CartControlsProps) => {
    const { user, isAuthenticated } = useAuthStore();
    const isLoggedIn = isAuthenticated && user;

    // products
    const product = useProductStore((s) => s.products.find(p => p.id === productId));

    // guest cart store
    const guestCartItems = useCartStore((s) => s.guestCartItems);
    const addToGuestCart = useCartStore((s) => s.incrementGuestCartItems);
    const removeFromGuestCart = useCartStore((s) => s.decrementGuestCartItems);

    // user cart store
    const userCartItems = useCartStore((s) => s.items);
    const { mutate: handleAddToUserCart } = useAddToCart();
    const { mutate: handleReduceFromUserCart } = useDecrementInCart();

    // pick cart based on login
    const cartItems = isLoggedIn ? userCartItems : guestCartItems;

    // find the cart item for the product
    const cartItem = cartItems?.find((item) => {
        if ("product" in item) {
            return item.product.id === productId;
        }
        return item.productId === productId;
    });


    const handleIncrement = () => {
        if (isLoggedIn) {
            handleAddToUserCart({ productId, quantity: 1 });
        } else {
            // check if new quantity exceeds stock
            const productStock = product?.stock || 0;
            const currentQuantity = cartItem ? cartItem.quantity : 0;

            if (currentQuantity + 1 > productStock) {
                toast.error("No more available stock.");
                return;
            }
            addToGuestCart({ productId, quantity: 1 });
        }
    };

    const handleDecrement = () => {
        if (isLoggedIn) {
            handleReduceFromUserCart({ productId, quantity: 1 });
        } else {
            removeFromGuestCart({ productId, quantity: 1 });
        }
    };

    if (cartItem) {
        return (
            <div className="flex items-center space-x-2">
                
                <Button variant="outline" size="sm" onClick={handleDecrement}>
                    –
                </Button>          
                <Button variant="outline" size="sm" onClick={handleIncrement}>
                    +
                </Button>
                {showCount && <span className="px-2">({cartItem.quantity}) in cart</span>}
            </div>
        );
    }

    return (
        <Button variant="default" size="sm" onClick={handleIncrement}>
            + Add to Cart
        </Button>
    );
};
