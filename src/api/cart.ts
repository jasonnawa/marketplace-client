import client from "./api-client";
import type { ProductDto } from "./products";

export interface UpdateCartDto {
  productId: number;
  quantity: number;
}

export interface CartItemsDto {
  items : UpdateCartDto[]
}

export interface CartDto {
  id: number;
  userId?: number;
  items: CartItemDto[];
  subtotal: number;
  tax: number;
  total: number;
}
export interface CartItemDto {
  id: number;
  product: ProductDto;
  quantity: number;
}


export const getCart = async () => {
  const res = await client.get("/cart");
  return res.data;
};

export const AddItemInCart = async (dto: UpdateCartDto) => {
  const res = await client.post("/cart/add", dto);
  return res.data;
};

export const ReduceItemInCart = async (dto: UpdateCartDto) => {
  const res = await client.post("/cart/reduce", dto);
  return res.data;
};

export const removeFromCart = async (productId: number) => {
  const res = await client.delete(`/cart/${productId}`);
  return res.data;
};

export const cloneCart = async (cartItemsDto: CartItemsDto) => {
  const res = await client.post("/cart/clone", cartItemsDto);
  return res.data;
};
