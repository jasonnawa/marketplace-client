import type { CartDto } from "./cart";

export interface UserDto {
  firstname: string;
  lastname: string;
  email: string;
  role: string;
  cart?: CartDto;
}
