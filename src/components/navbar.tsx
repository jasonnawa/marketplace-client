import { Link } from "react-router-dom"
import { LogOutIcon, Menu, ShoppingCart, X } from "lucide-react"
import { Button } from "@/components/ui/button"
import { useAuthStore } from "@/api/stores/auth-store";
import { useCartStore } from "@/api/stores/cart-store";
import { useState } from "react";

export default function Navbar() {
  const { clearAuth, isAuthenticated } = useAuthStore()
  const [mobileOpen, setMobileOpen] = useState(false);
  const cart = useCartStore((state) => state.cart);
  const guestCartItems = useCartStore((state) => state.guestCartItems);

  const itemsCount = () => {
    if (cart) {
      return cart.items.reduce((acc, item) => acc + item.quantity, 0);
    }
    return guestCartItems.reduce((acc, item) => acc + item.quantity, 0);
  }

  const handleLogout = () => {
    clearAuth()
    window.location.href = "/login";
  }
  return (
    <nav className="w-full bg-gray-800 text-white px-6 py-4 flex items-center justify-between shadow-md">
      {/* Logo */}
      <div className="text-xl font-bold">
        <Link to="/">MarketPlace</Link>
      </div>

      {/* Desktop Menu */}
      <div className="hidden md:flex items-center space-x-4">
        <Link to="/cart">
          <Button variant="secondary" className="relative flex items-center">
            <ShoppingCart size={20} />
            {itemsCount() > 0 && (
              <span className="absolute -top-1 -right-1 bg-red-600 text-white rounded-full px-1.5 py-0.5 text-xs font-bold shadow">
                {itemsCount()}
              </span>
            )}
          </Button>
        </Link>

        {!isAuthenticated && (
          <>
            <Link to="/login">
              <Button
                variant="outline"
                className="flex items-center gap-2 border-gray-600 text-black hover:bg-gray-600 hover:text-white"
              >
                Login
              </Button>
            </Link>
            <Link to="/register">
              <Button
                variant="outline"
                className="flex items-center gap-2 bg-yellow-600 border-yellow-600 text-white hover:bg-yellow-700 hover:border-yellow-700"
              >
                Create Account
              </Button>
            </Link>
          </>
        )}

        {isAuthenticated && (
          <>
            <Link to="/orders">
              <Button
                variant="outline"
                className="flex items-center gap-2 bg-yellow-600 border-yellow-600 text-white hover:bg-yellow-600 hover:border-yellow-700"
              >
                Your Orders
              </Button>
            </Link>
            <Button
              variant="outline"
              className="flex items-center gap-2 border-red-400 bg-red-400 text-white"
              onClick={handleLogout}
            >
              <LogOutIcon />
            </Button>
          </>)}
      </div>

      {/* Mobile Hamburger */}
      <div className="md:hidden">
        <Link to="/cart" onClick={() => setMobileOpen(false)}>
          <Button variant="secondary" className="relative flex items-center">
            <ShoppingCart size={20} />
            {itemsCount() > 0 && (
              <span className="absolute -top-1 -right-1 bg-red-600 text-white rounded-full px-1.5 py-0.5 text-xs font-bold shadow">
                {itemsCount()}
              </span>
            )}
          </Button>
        </Link>
      </div>
      <div className="md:hidden">

        <button onClick={() => setMobileOpen(!mobileOpen)}>
          {mobileOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Menu Dropdown */}
      {mobileOpen && (
        <div className="absolute top-16 left-0 w-full bg-gray-800 flex flex-col items-start gap-4 p-6 md:hidden shadow-lg">
          {!isAuthenticated && (
            <>
              <Link to="/login" onClick={() => setMobileOpen(false)}>
                Login
              </Link>
              <Link to="/register" onClick={() => setMobileOpen(false)}>
                Register
              </Link>
            </>
          )}

          {isAuthenticated && (

            <>
              <Link to="/orders" onClick={() => setMobileOpen(false)}>
               Your Orders
              </Link>
            <Button
              onClick={() => {
                handleLogout();
                setMobileOpen(false);
              }}
              className="border-red-400 bg-red-400 text-white"
            >
             Logout <LogOutIcon />
            </Button>
            </>
          )}
        </div>
      )}
    </nav>
  )
}
