import { create } from 'zustand';
import type { OrderDto } from "../orders";

interface OrderStoreState {
    orders: OrderDto[];
    setOrders: (orders: OrderDto[]) => void;
}


export const useOrderStore = create<OrderStoreState>((set) => ({
    orders: [],
    setOrders: (orders) => set({ orders }),
}));