import client from "./api-client";

export interface CheckoutDto {
  items: { productId: number; quantity: number }[];
}

export interface OrderDto {
  id: number;
  userId: number;
  items: OrderItemDto[];
  subtotal: number;
  tax: number;
  total: number;
  status: string;
  createdAt: Date;
}

export interface OrderItemDto {
  productId: number;
  productName: string;
  quantity: number;
  price: number;
  total: number;
}

export const getOrders = async () => {
  const res = await client.get("/orders");
  return res.data;
};

export const getOrderById = async (id: number | string) => {
  const res = await client.get(`/orders/${id}`);
  return res.data;
};

export const checkout = async () => {
  const res = await client.post("/orders/checkout");
  return res.data;
};