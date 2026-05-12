"use client";

import { useState } from "react";

export default function Filters({ categories, onFilterChange }) {
  const [selectedCategory, setSelectedCategory] = useState("");
  const [priceRange, setPriceRange] = useState({ min: 0, max: 1000 });

  const handleCategoryChange = (category) => {
    setSelectedCategory(category);
    onFilterChange?.({ category, priceRange });
  };

  const handlePriceChange = (type, value) => {
    const newPriceRange = { ...priceRange, [type]: parseInt(value) };
    setPriceRange(newPriceRange);
    onFilterChange?.({ category: selectedCategory, priceRange: newPriceRange });
  };

  return (
    <div className="bg-gray-100 p-4 rounded-lg">
      <h3 className="font-bold text-lg mb-4">Filters</h3>

      <div className="mb-6">
        <h4 className="font-semibold mb-2">Category</h4>
        <div className="space-y-2">
          <label className="flex items-center">
            <input
              type="radio"
              checked={selectedCategory === ""}
              onChange={() => handleCategoryChange("")}
              className="mr-2"
            />
            All Categories
          </label>
          {categories?.map((category) => (
            <label key={category} className="flex items-center">
              <input
                type="radio"
                checked={selectedCategory === category}
                onChange={() => handleCategoryChange(category)}
                className="mr-2"
              />
              {category}
            </label>
          ))}
        </div>
      </div>

      <div>
        <h4 className="font-semibold mb-2">Price Range</h4>
        <div className="space-y-2">
          <div>
            <label className="text-sm">Min: ${priceRange.min}</label>
            <input
              type="range"
              min="0"
              max="1000"
              value={priceRange.min}
              onChange={(e) => handlePriceChange("min", e.target.value)}
              className="w-full"
            />
          </div>
          <div>
            <label className="text-sm">Max: ${priceRange.max}</label>
            <input
              type="range"
              min="0"
              max="1000"
              value={priceRange.max}
              onChange={(e) => handlePriceChange("max", e.target.value)}
              className="w-full"
            />
          </div>
        </div>
      </div>
    </div>
  );
}
