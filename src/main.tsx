import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import "./index.css";

import Layout from "./layouts/app-layout.tsx";
import App from "./App.tsx";
import Cart from "./pages/cart.tsx";
import Login from "./pages/login.tsx";
import Register from "./pages/register.tsx";
import ProductDetail from "./pages/product-detail.tsx";
import { Toaster } from "sonner";
import { ProtectedRoute } from "./layouts/route-wrappers/protected-route.tsx";
import Checkout from "./pages/checkout.tsx";
import OrdersPage from "./pages/orders.tsx";
const queryClient = new QueryClient();

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <QueryClientProvider client={queryClient}>
      <BrowserRouter>
        <Routes>
          {/* Authentication routes */}
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />

          {/* Public routes */}
          <Route element={<Layout />}>
            <Route path="/" element={<App />} />
            <Route path="/products/:id" element={<ProductDetail />} />
            <Route path="/cart" element={<Cart />} />

            {/* Protected routes */}
            <Route element={<ProtectedRoute />}>
              <Route path="/checkout" element={<Checkout />} />
              <Route path="/orders" element={<OrdersPage />} />
            </Route>
          </Route>
        </Routes>
      </BrowserRouter>
      <Toaster richColors position="top-right" />
    </QueryClientProvider>
  </StrictMode>
);
