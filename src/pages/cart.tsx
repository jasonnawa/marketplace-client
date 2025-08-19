import { useEffect } from "react";
import { useCartStore } from "@/api/stores/cart-store";
import { getUserCart } from "@/api/hooks/cart-queries";
import { CartControls } from "@/components/cart-controls";
import { useAuthStore } from "@/api/stores/auth-store";
import { useProductStore } from "@/api/stores/product-store";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { ShoppingCart } from "lucide-react";
import BackNav from "@/components/back-nav";
import LoadingState from "@/components/loading-state";

export default function Cart() {
  const isAuthenticated = useAuthStore((s) => s.isAuthenticated);

  // Store data
  const cart = useCartStore((s) => s.cart);
  const cartItems = useCartStore((s) => s.items);
  const guestCartItems = useCartStore((s) => s.guestCartItems);
  const products = useProductStore((s) => s.products);

  // Fetch user cart when logged in
  const { mutate: fetchUserCart, isPending } = getUserCart();

  useEffect(() => {
    if (isAuthenticated) {
      fetchUserCart();
    }
  }, [isAuthenticated]);

  // Merge guest cart with product details
  const guestItemsWithProduct = guestCartItems.map((item) => {
    const product = products.find((p) => p.id === item.productId);
    return { ...item, product };
  });

  // Pick which items to render
  const itemsToRender = isAuthenticated ? cartItems : guestItemsWithProduct;

  // Empty cart state
  if (isPending) {
    return <LoadingState size={64} text="Loading cart..." />;
  }

  if (itemsToRender.length === 0) {
    return(
    <div className="flex flex-col items-center justify-center py-20">
      <ShoppingCart className="w-16 h-16 text-gray-400 mb-4" />
      <h1 className="text-2xl font-bold mb-2">Your Cart is Empty</h1>
      <p className="text-gray-600 mb-6 text-center">
        Looks like you haven’t added anything to your cart yet.
      </p>
      <Link to="/">
      <Button >
        Browse Products
      </Button>
      </Link>
    </div>
  )}

  // Subtotal & total calculation
  const subtotal = isAuthenticated
    ? cart?.subtotal || 0
    : guestItemsWithProduct.reduce(
      (sum, item) => sum + ((item.product?.price || 0) * item.quantity),
      0
    );

  const tax = subtotal * 0.1;
  const total = isAuthenticated ? cart?.total || 0 : subtotal + tax;

  return (
    <div className="p-2 flex flex-col min-h-screen">
      <BackNav to="/"/>
      <h1 className="text-2xl font-bold mb-6">Cart</h1>

      <div className="flex flex-col md:flex-row gap-6 flex-1">
        {/* LEFT - Cart Items */}
      <div className="w-full space-y-4">
          {itemsToRender.map((item) => {
            const product = isAuthenticated ? item.product : item.product;
            if (!product) return null;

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
                <CartControls productId={product.id} showCount={false} />
              </div>
            );
          })}
        </div>

        {/* RIGHT - Order Summary */}
        <div className="w-full md:w-1/3 border p-6 rounded-lg shadow-md h-fit">
          <h2 className="text-xl font-semibold mb-4">Order Summary</h2>

          <div className="flex justify-between mb-2">
            <span>Subtotal</span>
            <span>${subtotal.toLocaleString()}</span>
          </div>

          <div className="flex justify-between mb-2">
            <span>Tax (10%)</span>
            <span>${tax.toLocaleString()}</span>
          </div>

          <div className="border p-4 text-center mb-2">
            Shipping & Service fees not included
          </div>

          <div className="flex justify-between font-bold text-lg mb-4">
            <span>Total</span>
            <span>${total.toLocaleString()}</span>
          </div>

          <Link to={'/checkout'} className="flex items-center justify-center gap-2">
            <Button
              variant="default"
              className="w-full"
              disabled={itemsToRender.length === 0}
            >
              {isAuthenticated ? 'Go to Checkout' : 'Login to Checkout'}
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
}
