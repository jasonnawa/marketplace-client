import { useEffect, useState } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import type { OrderDto } from "@/api/orders";
import { useFetchOrders } from "@/api/hooks/order-queries";
import { useOrderStore } from "@/api/stores/order-store";
import BackNav from "@/components/back-nav";
import { ListOrderedIcon } from "lucide-react";
import { Link } from "react-router-dom";


export default function OrdersPage() {
    const [selectedOrder, setSelectedOrder] = useState<OrderDto | null>(null);
    const orders = useOrderStore((state) => state.orders);
    const { mutate: fetchOrders } = useFetchOrders();

    // Fetch orders when the component mounts
    useEffect(() => {
        fetchOrders();
    }, []);

    if (orders.length === 0 || !orders) {
        return (
            <div className="flex flex-col items-center justify-center py-20">
                <ListOrderedIcon className="w-16 h-16 text-gray-400 mb-4" />
                <h1 className="text-2xl font-bold mb-2">Your Orders are Empty</h1>
                <p className="text-gray-600 mb-6 text-center">
                    Looks like you don't have any orders yet.
                </p>
                <Link to="/">
                    <Button >
                        Browse Products
                    </Button>
                </Link>
            </div>
        );
    }

    return (
        <div className="p-2">
            <BackNav to="/cart" />
            <h1 className="text-2xl font-bold mb-6">My Orders</h1>

            {/* Orders List */}
            <div className="space-y-4">
                {orders.map((order) => (
                    <div
                        key={order.id}
                        className="flex justify-between items-center p-4 border rounded-lg shadow-sm bg-white"
                    >
                        <div>
                            <p className="font-semibold">Order #{order.id}</p>
                            <p className="text-sm text-gray-500">
                                {new Date(order.createdAt).toLocaleString()}
                            </p>
                            <p className="text-sm">Status: {order.status}</p>
                        </div>
                        <div className="flex items-center gap-4">
                            <p className="font-medium">${order.total.toFixed(2)}</p>
                            <Button variant="outline" onClick={() => setSelectedOrder(order)}>
                                View
                            </Button>
                        </div>
                    </div>
                ))}
            </div>

            {/* Modal */}
            <Dialog open={!!selectedOrder} onOpenChange={() => setSelectedOrder(null)}>
                <DialogContent className="max-w-lg">
                    <DialogHeader>
                        <DialogTitle>Order #{selectedOrder?.id}</DialogTitle>
                    </DialogHeader>

                    {selectedOrder && (
                        <div className="space-y-4">
                            <p className="text-sm text-gray-500">
                                Placed on {new Date(selectedOrder.createdAt).toLocaleString()}
                            </p>
                            <p>Status: {selectedOrder.status}</p>

                            <div className="border-t pt-3 space-y-2">
                                {selectedOrder.items.map((item) => (
                                    <div
                                        key={item.productId}
                                        className="flex justify-between text-sm"
                                    >
                                        <span>
                                            {item.productName} × {item.quantity}
                                        </span>
                                        <span>${item.total.toFixed(2)}</span>
                                    </div>
                                ))}
                            </div>

                            <div className="border-t pt-3 text-right space-y-1 text-sm">
                                <p>Subtotal: ${selectedOrder.subtotal.toFixed(2)}</p>
                                <p>Tax: ${selectedOrder.tax.toFixed(2)}</p>
                                <p className="font-bold">Total: ${selectedOrder.total.toFixed(2)}</p>
                            </div>
                        </div>
                    )}
                </DialogContent>
            </Dialog>
        </div>
    );
}
