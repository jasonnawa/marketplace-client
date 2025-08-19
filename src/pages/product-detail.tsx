import { useGetProductById } from "@/api/hooks/product-queries";
import { useProductStore } from "@/api/stores/product-store";
import BackNav from "@/components/back-nav";
import { CartControls } from "@/components/cart-controls";
import LoadingState from "@/components/loading-state";
import { Button } from "@/components/ui/button";
import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";

export default function ProductDetail() {
  const { id } = useParams<{ id: string }>();
  const productId = Number(id);
  const [activeTab, setActiveTab] = useState("description");

  const selectedProduct = useProductStore((state) => state.selectedProduct);
  const { mutate: fetchProductById, isPending } = useGetProductById(productId);

  // Fetch product details on component mount
  useEffect(() => {
    if (productId) {
      fetchProductById();
    }
  }, []);


  if (isPending) {
    return <LoadingState size={64} text="Loading product details..." />;
  }
  if (!selectedProduct) {
    return <div>Product not found</div>;
  }
  return (
    <div className="flex flex-col min-h-screen">
      <BackNav to="/" />
      {/* Main content */}
      <main className="flex-1 container mx-auto p-4 sm:p-6 grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-8">
        {/* Left Section: Images */}
        <div className="lg:col-span-2 flex flex-col md:flex-row gap-4">
          {/* Thumbnails */}
          <div className="flex md:flex-col gap-2 md:gap-4 order-2 md:order-1">
            {selectedProduct.images.map((image, i) => (
              <div
                key={i}
                className="w-20 h-20 sm:w-28 sm:h-28 bg-gray-200 rounded overflow-hidden flex items-center justify-center"
              >
                <img
                  src={image}
                  alt={selectedProduct.name}
                  className="w-full h-full object-cover"
                />
              </div>
            ))}
          </div>

          {/* Main image */}
          <div className="flex-1 bg-gray-100 rounded overflow-hidden order-1 md:order-2">
            {selectedProduct.images.length === 0 ? (
              <div className="w-full h-64 sm:h-80 flex items-center justify-center text-gray-400">
                <span>N/A</span>
              </div>
            ) : (
              <img
                src={selectedProduct.images[0]}
                alt={selectedProduct.name}
                className="w-full h-64 sm:h-80 md:h-full object-cover"
              />
            )}
          </div>
        </div>

        {/* Right Section: Product Info */}
        <div className="border rounded-2xl p-4 sm:p-6 shadow-sm bg-white flex flex-col gap-6">
          {/* Product Name & Price */}
          <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start gap-2">
            <h2 className="text-xl sm:text-2xl font-semibold">{selectedProduct.name}</h2>
            <p className="text-lg sm:text-xl font-bold text-green-600">${selectedProduct.price}</p>
          </div>

          {/* Stock Badge */}
          <div className="self-start bg-green-100 text-green-700 text-xs sm:text-sm font-medium px-3 sm:px-4 py-1.5 sm:py-2 rounded-full">
            In Stock: {selectedProduct.stock}
          </div>

          {/* Cart Controls */}
          <div>
            <CartControls productId={selectedProduct.id} />
          </div>

          {/* Cart Button */}
          <Link to="/cart" className="w-full">
            <Button className="w-full rounded-xl py-2.5 sm:py-3 text-sm sm:text-base font-medium">
              View Items in Cart
            </Button>
          </Link>
        </div>
      </main>


      {/* Tabs + Content */}
      <section className="container mx-auto p-6">
        {/* Tabs */}
        <div className="flex flex-wrap gap-2 mb-4">
          {["description", "details", "docs"].map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-4 py-2 rounded text-sm sm:text-base transition ${activeTab === tab
                  ? "bg-black text-white"
                  : "bg-gray-200 text-black hover:bg-gray-300"
                }`}
            >
              {tab === "description"
                ? "Description"
                : tab === "details"
                  ? "Product Details"
                  : "Documentation"}
            </button>
          ))}
        </div>

        {/* Content Area */}
        <div className="border rounded-lg p-4 sm:p-6 min-h-[200px]">
          {activeTab === "description" && (
            <p className="text-gray-700">{selectedProduct.description}</p>
          )}
          {activeTab === "details" && <p className="text-gray-500">N/A.</p>}
          {activeTab === "docs" && <p className="text-gray-500">N/A.</p>}
        </div>
      </section>


    </div>
  );
}
