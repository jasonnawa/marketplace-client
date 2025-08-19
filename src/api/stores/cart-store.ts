import { create } from 'zustand';
import type { CartDto, CartItemDto, UpdateCartDto } from '../cart';


interface CartState {
    cart: CartDto | null;
    items: CartItemDto[];
    guestCartItems: UpdateCartDto[];
    setCart: (cart: CartDto) => void;
    incrementGuestCartItems: (items: UpdateCartDto) => void;
    decrementGuestCartItems: (items: UpdateCartDto) => void;
    clearCart: () => void;
}


export const useCartStore = create<CartState>((set) => ({
    cart: null,
    items: [],
    guestCartItems: [],
    setCart: (cart: CartDto) => set({ items: cart.items, cart:cart }),
    clearCart: () => set({ items: [], cart: null }),
    incrementGuestCartItems: (item: UpdateCartDto) =>
        set((state) => {
            const existingItem = state.guestCartItems.find(
                (i) => i.productId === item.productId
            );

            if (existingItem) {
                // update quantity
                const updatedItems = state.guestCartItems.map((i) =>
                    i.productId === item.productId
                        ? { ...i, quantity: i.quantity + item.quantity }
                        : i
                );
                return { guestCartItems: updatedItems };
            } else {
                // add new item
                const newItem: UpdateCartDto = {
                    productId: item.productId,
                    quantity: item.quantity,
                };
                return { guestCartItems: [...state.guestCartItems, newItem] };
            }
        }),
    decrementGuestCartItems: (item: UpdateCartDto) =>
        set((state) => {
            const existingItem = state.guestCartItems.find(
                (i) => i.productId === item.productId
            );

            if (existingItem) {
                const updatedQuantity = existingItem.quantity - item.quantity;

                if (updatedQuantity > 0) {
                    // update quantity
                    const updatedItems = state.guestCartItems.map((i) =>
                        i.productId === item.productId ? { ...i, quantity: updatedQuantity } : i
                    );
                    return { guestCartItems: updatedItems };
                } else {
                    // remove item if quantity is zero or less
                    const filteredItems = state.guestCartItems.filter(
                        (i) => i.productId !== item.productId
                    );
                    return { guestCartItems: filteredItems };
                }
            }

            // if item doesn’t exist, just return state (no-op)
            return { guestCartItems: state.guestCartItems };
        }),


}));