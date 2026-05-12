"use client";

import { formatCurrency } from "@/utils/helpers";

export default function ProductCard({ product, onAddToCart }) {
  return (
    <div className="border rounded-lg shadow-md p-4 hover:shadow-lg transition-shadow">
      <div className="mb-4">
        <h3 className="text-lg font-semibold mb-2">{product.name}</h3>
        <p className="text-gray-600 text-sm mb-2">{product.description}</p>
        <p className="text-gray-500 text-xs mb-2">
          Category: {product.category}
        </p>
      </div>

      <div className="flex justify-between items-center">
        <div>
          <p className="text-2xl font-bold text-blue-600">
            {formatCurrency(product.price)}
          </p>
          <p className="text-gray-600 text-xs">
            Stock: {product.stock > 0 ? product.stock : "Out of stock"}
          </p>
        </div>

        <button
          onClick={() => onAddToCart?.(product)}
          disabled={product.stock === 0}
          className="px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 disabled:bg-gray-400 text-sm"
        >
          Add to Cart
        </button>
      </div>
    </div>
  );
}
