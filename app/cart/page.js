"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Navbar from "@/components/ui/Navbar";
import CartItem from "@/components/ecommerce/CartItem";
import Loader from "@/components/ui/Loader";
import { formatCurrency } from "@/utils/helpers";
import { cartService } from "@/services/cartService";

export default function CartPage() {
  const router = useRouter();
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Load cart on mount
    const cartItems = cartService.getCart();
    setItems(cartItems);
    setLoading(false);
  }, []);

  const handleUpdateQuantity = (productId, quantity) => {
    cartService.updateQuantity(productId, quantity);
    const cartItems = cartService.getCart();
    setItems(cartItems);
  };

  const handleRemove = (productId) => {
    cartService.removeItem(productId);
    const cartItems = cartService.getCart();
    setItems(cartItems);
  };

  const handleCheckout = () => {
    if (items.length === 0) {
      alert("Cart is empty");
      return;
    }
    router.push("/checkout");
  };

  if (loading) {
    return (
      <div>
        <Navbar />
        <div className="flex items-center justify-center min-h-screen">
          <Loader size="large" />
        </div>
      </div>
    );
  }

  const total = cartService.getTotal();

  return (
    <div>
      <Navbar />
      <div className="max-w-7xl mx-auto px-4 py-8">
        <h1 className="text-3xl font-bold mb-8">Shopping Cart</h1>

        {items.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-gray-600 mb-6">Your cart is empty</p>
            <button
              onClick={() => router.push("/products")}
              className="px-6 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600"
            >
              Continue Shopping
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2">
              {items.map((item) => (
                <CartItem
                  key={item.id}
                  item={item}
                  onUpdateQuantity={handleUpdateQuantity}
                  onRemove={handleRemove}
                />
              ))}
            </div>

            <div className="bg-gray-50 rounded-lg p-6 h-fit sticky top-4">
              <h2 className="text-2xl font-bold mb-6">Order Summary</h2>

              <div className="space-y-4 mb-6 border-b pb-6">
                <div className="flex justify-between">
                  <p>Subtotal</p>
                  <p>{formatCurrency(total)}</p>
                </div>
                <div className="flex justify-between">
                  <p>Shipping</p>
                  <p>Free</p>
                </div>
                <div className="flex justify-between">
                  <p>Tax</p>
                  <p>{formatCurrency(total * 0.1)}</p>
                </div>
              </div>

              <div className="flex justify-between mb-6">
                <p className="text-lg font-bold">Total</p>
                <p className="text-lg font-bold">
                  {formatCurrency(total * 1.1)}
                </p>
              </div>

              <button
                onClick={handleCheckout}
                className="w-full px-6 py-3 bg-blue-500 text-white rounded-lg hover:bg-blue-600 font-semibold mb-3"
              >
                Proceed to Checkout
              </button>

              <button
                onClick={() => router.push("/products")}
                className="w-full px-6 py-2 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300"
              >
                Continue Shopping
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
