import React from 'react';
import { Link } from 'react-router-dom';

const ProductCard = ({ product }) => {
  return (
    <Link
      to={`/product/${product.slug}`}
      className="group block bg-white rounded-lg overflow-hidden shadow-sm hover:shadow-md transition-shadow duration-300"
    >
      {/* Product Image */}
      <div className="relative aspect-square bg-gray-100 overflow-hidden">
        <img
          src={product.image_url || 'https://via.placeholder.com/400'}
          alt={product.name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
        />
        {product.available_quantity === 0 && (
          <div className="absolute inset-0 bg-black bg-opacity-50 flex items-center justify-center">
            <span className="text-white font-semibold text-lg">Out of Stock</span>
          </div>
        )}
      </div>

      {/* Product Details */}
      <div className="p-4">
        <h3 className="text-lg font-medium text-gray-900 mb-2 line-clamp-2 min-h-[3.5rem]">
          {product.name}
        </h3>

        {/* Price */}
        <div className="flex items-center justify-between">
          <div className="flex items-baseline space-x-2">
            <span className="text-xl font-bold text-gray-900">
              ${product.offer_price || product.mrp}
            </span>
            {product.offer_price && product.offer_price < product.mrp && (
              <span className="text-sm text-gray-500 line-through">
                ${product.mrp}
              </span>
            )}
          </div>

          {/* Discount Badge */}
          {product.offer_price && product.offer_price < product.mrp && (
            <span className="text-xs font-semibold text-green-600 bg-green-50 px-2 py-1 rounded">
              {Math.round((1 - product.offer_price / product.mrp) * 100)}% OFF
            </span>
          )}
        </div>
      </div>
    </Link>
  );
};

export default ProductCard;