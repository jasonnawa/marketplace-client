import { useCallback, useEffect } from "react"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card"
import { Pagination, PaginationContent, PaginationItem, PaginationNext, PaginationPrevious } from "@/components/ui/pagination"
import { useProductStore } from "@/api/stores/product-store"
import { useGetProducts } from "@/api/hooks/product-queries"
import type { ProductQueryParams } from "@/api/products"
import debounce from 'lodash.debounce';
import ProductFilters from "@/components/product-filter"
import { useNavigate } from "react-router-dom";
import { useCartStore } from "@/api/stores/cart-store"
import { useAddToCart } from "@/api/hooks/cart-queries"
import { useAuthStore } from "@/api/stores/auth-store"
import { CartControls } from "@/components/cart-controls"


export default function Storefront() {
  const navigate = useNavigate();

  // Get user authentication state
  const { user, isAuthenticated } = useAuthStore()
  const isLoggedIn = isAuthenticated && user;

  const products = useProductStore((state) => state.products);
  const paginationQuery: ProductQueryParams = useProductStore((state) => state.paginationQuery);
  const pagination = useProductStore((state) => state.pagination);
  const setPaginationQuery = useProductStore((state) => state.setPaginationQuery);

  const cart = useCartStore((state) => state.cart);
  const cartItems = useCartStore((state) => state.items);

  const { mutate: fetchProducts, isPending } = useGetProducts();

  // Fetch products on component mount
  useEffect(() => {
    fetchProducts(paginationQuery);
  }, [paginationQuery.page]);

  // Handle pagination changes
  const handlePageChange = (newPage: number) => {
    if (newPage < 1 || newPage > pagination.totalPages) return;
    const updatedQuery = { ...paginationQuery, page: newPage };
    setPaginationQuery(updatedQuery);
  }

  //handle search input change
  const handleSearchChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const searchQuery = event.target.value;
    const updatedQuery = { ...paginationQuery, search: searchQuery, page: 1 };
    setPaginationQuery(updatedQuery);
    debouncedFetch(updatedQuery);
  }

  const debouncedFetch = useCallback(
    debounce((query) => {
      setPaginationQuery(query);
      fetchProducts(query);
    }, 500),
    []
  );

  const viewProduct = (id: number) => {
    navigate(`/products/${id}`);
  };
  return (
    <div className="flex flex-col min-h-screen">
      {/* Main Content */}
      <main className="flex flex-1">
        {/* Sidebar Filters */}
        <aside className="w-1/4 border-r p-4">
          <h2 className="text-lg font-semibold mb-4">Filters</h2>
          {/* Add filter controls here */}
          <ProductFilters />
        </aside>

        {/* Right Side - Search + Products */}
        <section className="flex-1 p-6">
          {/* Search */}
          <div className="mb-6">
            <Input
              placeholder="Search products..."
              className="w-full max-w-md"
              onChange={handleSearchChange}
            />
          </div>

          {/* Products Grid */}
          {isPending ? (
            <div className="flex flex-col items-center justify-center min-h-[60vh] text-gray-500">
              <svg
                className="w-16 h-16 mb-4 animate-spin"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M4 4v5h.582m15.838 0H20v5h-.582M4 14v5h.582M19.418 14H20v5h-.582"
                />
              </svg>
              <p className="text-lg font-semibold">Loading products...</p>
            </div>
          ) : products && products.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {products.map((product) => (
                <Card key={product.id}  >
                  <CardHeader className="p-0 m-0 h-44 bg-gray-200">
                    {product.images && product.images.length > 0 ? (
                      <img
                        src={product.images[0]}
                        alt={product.name}
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center text-gray-400">
                        <span>N/A</span>
                      </div>
                    )}
                  </CardHeader>

                  <CardContent>
                    <h3 className="font-bold">{product.name}</h3>
                    <p className="text-sm text-gray-500">{product.description}</p>
                    <h3 className="font-bold">${product.price}</h3>
                  </CardContent>

                  <CardFooter className="flex justify-between items-center">
                    {/* View Product */}
                    <Button
                      onClick={() => viewProduct(product.id)}
                      variant="default"
                      size="sm"
                    >
                      View
                    </Button>

                    {/* Cart controls */}
                    <CartControls
                      productId={product.id}
                    />
                  </CardFooter>

                </Card>


              ))}
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center mt-20 text-gray-400 min-h-[60vh]">
              <svg
                className="w-16 h-16 mb-4"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M9 17v-6a2 2 0 012-2h2a2 2 0 012 2v6m4-6h2a2 2 0 012 2v6a2 2 0 01-2 2h-2m-4-6H9"
                />
              </svg>
              <p className="text-lg font-semibold">No products found</p>
              <p className="text-sm text-gray-500 mt-1">Try adjusting your filters or come back later.</p>
            </div>
          )}


          {/* Pagination */}
          <div className="flex justify-center mt-8">
            <Pagination>
              <PaginationContent>
                <PaginationItem>
                  <PaginationPrevious
                    className={paginationQuery.page <= 1 ? "pointer-events-none opacity-50" : "cursor-pointer"}
                    onClick={() => handlePageChange(paginationQuery.page - 1)}
                  />
                </PaginationItem>
                <span className="text-sm">
                  Page {paginationQuery.page} of {pagination.totalPages}
                </span>
                <PaginationItem>
                  <PaginationNext
                    className={paginationQuery.page >= pagination.totalPages ? "pointer-events-none opacity-50" : "cursor-pointer"}
                    onClick={() => handlePageChange(paginationQuery.page + 1)}
                  />
                </PaginationItem>
              </PaginationContent>
            </Pagination>
          </div>
        </section>
      </main>
    </div>
  )
}


