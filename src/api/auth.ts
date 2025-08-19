import client from "./api-client";

export interface LoginDto{
    email: string;
    password: string;
}

export interface RegisterDto{
    firstname: string;
    lastname: string;
    email: string;
    password: string;
}

export const login = async (loginDto: LoginDto) => {
  const res = await client.post("/auth/login", loginDto);
  return res.data;
};

export const registerFn = async (registerDto: RegisterDto) => {
  const res = await client.post('/auth/register', registerDto);
  return res.data;
};

