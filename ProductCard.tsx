import React from 'react';
import { Product } from '../types';
import { Star } from 'lucide-react';

interface ProductCardProps {
  product: Product;
}

const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-100 p-2 flex flex-col relative">
       {/* Pack Size Badge */}
      {product.packSize && (
        <div className="absolute top-2 left-2 bg-blue-50 text-blue-800 text-[10px] font-bold px-1.5 py-0.5 rounded border border-blue-100">
          {product.packSize}
        </div>
      )}

      <div className="relative aspect-square mb-2">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-contain p-2"
        />
        {/* Offer Badge - Circular if best deal, else standard absolute */}
        {product.isBestDeal ? (
            <div className="absolute -bottom-4 -left-2 w-16 h-16 bg-teal-800 rounded-full flex flex-col items-center justify-center text-white border-2 border-white shadow-md z-10">
                <span className="text-xs font-bold">30%</span>
                <span className="text-[8px]">off</span>
                <img src="https://picsum.photos/20/20?random=99" alt="brand" className="w-4 h-4 rounded-full mt-0.5" />
            </div>
        ) : (
             <div className="absolute top-0 right-0">
                  {/* Heart Icon placeholder */}
             </div>
        )}
         {/* Green Offer Starburst equivalent */}
         <div className="absolute top-0 right-0">
             <div className="bg-brand-green text-white text-[10px] font-bold rounded-full w-10 h-10 flex flex-col items-center justify-center">
                 <span>₹{product.mrp - product.price}</span>
                 <span>OFF</span>
             </div>
         </div>
      </div>

      <div className="mt-2 flex-1 flex flex-col">
        <h3 className="text-xs text-gray-700 font-medium line-clamp-2 leading-tight h-8 mb-1">
          {product.name}
        </h3>

        {/* Rating */}
        <div className="flex items-center space-x-1 mb-2">
          <div className="flex items-center bg-gray-100 px-1 py-0.5 rounded text-[10px] text-gray-600">
            <span className="font-bold mr-0.5">{product.rating}</span>
            <Star size={8} fill="orange" className="text-orange-400" />
          </div>
          <span className="text-[10px] text-gray-400">({product.reviewCount})</span>
        </div>

        {/* Price and Add Button */}
        <div className="flex items-end justify-between mt-auto">
            <div className="flex flex-col">
                <div className="flex items-center space-x-1">
                     <span className="bg-primary text-white text-sm font-bold px-2 py-0.5 rounded">
                        ₹{product.price}
                    </span>
                    <div className="flex flex-col leading-none">
                        <span className="text-[8px] text-gray-400">MRP</span>
                        <span className="text-[10px] text-gray-400 line-through">₹{product.mrp}</span>
                    </div>
                </div>
                <div className="text-[9px] text-purple-600 bg-purple-50 px-1 rounded w-max mt-1 border border-purple-100">
                    Free Delivery
                </div>
            </div>

            <button className="text-primary font-bold text-xs border border-primary px-3 py-1.5 rounded bg-white hover:bg-red-50 active:bg-red-100 transition-colors uppercase">
                Add
            </button>
        </div>

        {/* See more link */}
        <div className="mt-2 bg-[#FFF6E8] text-amber-700 text-[10px] py-1 px-2 rounded flex items-center justify-between">
            <span>See more like this</span>
            <span className="text-[10px]">▶</span>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;