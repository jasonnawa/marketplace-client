import { useEffect } from "react";
import { useCartStore } from "@/api/stores/cart-store";
import { getUserCart } from "@/api/hooks/cart-queries";
import { useAuthStore } from "@/api/stores/auth-store";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { useCheckout } from "@/api/hooks/order-queries";
import LoadingState from "@/components/loading-state";
import BackNav from "@/components/back-nav";

export default function Checkout() {
  const isAuthenticated = useAuthStore((s) => s.isAuthenticated);

  // Store data
  const cart = useCartStore((s) => s.cart);
  const cartItems = useCartStore((s) => s.items);

  // Fetch user cart when logged in
  const { mutate: fetchUserCart, isPending } = getUserCart();
  const { mutate: checkoutUser, isPending: isCheckoutPending } = useCheckout();

  useEffect(() => {
    if (isAuthenticated) {
      fetchUserCart();
    }
  }, [isAuthenticated]);


  // Empty cart state
  if (isPending) {
    return <LoadingState  size={64} text="Loading checkout..." />;
  }

  if (cartItems.length === 0 || !cart) {
    return (
      <div className="p-6">
        <h1 className="text-2xl font-bold mb-4">Your Cart is Empty</h1>
        <p className="text-gray-600 text-center">Add items to your cart to proceed.</p>
        <Link to="/products">
          <Button variant='default' className="mt-4" >
            Go to Products
          </Button>
        </Link>
      </div>
    );
  }


  return (
    <div className="p-2 flex flex-col min-h-screen">
      <BackNav to="/cart" />
      <h1 className="text-2xl font-bold mb-6"> Checkout</h1>

      <div className="flex flex-col md:flex-row gap-6 flex-1">
        {/* LEFT - Cart Items */}
        <div className="w-full space-y-4">
          {cart?.items.map((item) => {
            const product = item.product
            return (
              <div
                key={product.id}
                className="flex items-center justify-between border p-4 rounded-lg shadow-sm"
              >
                <div className="flex items-center gap-4">
                  <div className="w-16 h-16 bg-gray-200 rounded">
                    <img
                      src={product.images?.[0]}
                      alt={product.name}
                      className="w-full h-full object-cover rounded"
                    />
                  </div>
                  <div>
                    <p className="font-semibold">{product.name}</p>
                    <p>
                      ${product.price.toLocaleString()} × {item.quantity}
                    </p>
                  </div>
                </div>
                <div>
                  <h4>
                    ${(product.price * item.quantity).toLocaleString()}
                  </h4>
                </div>
              </div>
            );
          })}
        </div>

        {/* RIGHT - Order Summary */}
        <div className="w-full md:w-1/3 border p-6 rounded-lg shadow-md h-fit">
          <h2 className="text-xl font-semibold mb-4">Order Summary</h2>

          <div className="flex justify-between mb-2">
            <span>Subtotal</span>
            <span>${cart.subtotal.toLocaleString()}</span>
          </div>

          <div className="flex justify-between mb-2">
            <span>Tax (10%)</span>
            <span>${cart.tax.toLocaleString()}</span>
          </div>

          <div className="border p-4 text-center mb-2">
            Shipping & Service fees not included
          </div>

          <div className="flex justify-between font-bold text-lg mb-4">
            <span>Total</span>
            <span>${cart.total.toLocaleString()}</span>
          </div>

          <Button
            variant="default"
            className="w-full"
            onClick={() => checkoutUser()}
            disabled={isCheckoutPending}
          >
            {isCheckoutPending ? 'Verifying Transaction...' : 'Make Payment'}
          </Button>
        </div>
      </div>
    </div>
  );
}
