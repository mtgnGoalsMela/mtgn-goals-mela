import React, { useState } from 'react';
import { Search, Mic } from 'lucide-react';

const SIDEBAR_ITEMS = [
  { id: '1', name: 'Dal, Rice, Spices', icon: '🌾' },
  { id: '2', name: 'Snacks', icon: '🍟' },
  { id: '3', name: 'Home Care', icon: '🧼' },
  { id: '4', name: 'Packaged Food', icon: '🥫' },
  { id: '5', name: 'Personal Care', icon: '🧴' },
  { id: '6', name: 'Tea & Drinks', icon: '☕' },
  { id: '7', name: 'Bath & Handwash', icon: '🚿' },
  { id: '8', name: 'Hair Care', icon: '💇' },
  { id: '9', name: 'Face & Skincare', icon: '🧖' },
];

const CategoryScreen: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState(SIDEBAR_ITEMS[0].id);

  return (
    <div className="flex flex-col h-screen bg-white">
      {/* Header */}
      <div className="px-3 py-3 border-b border-gray-100 sticky top-0 bg-white z-10">
          <div className="flex items-center justify-between mb-2">
               <h1 className="text-lg font-bold text-gray-800">Categories</h1>
               <div className="flex space-x-3 text-gray-600">
                   <Search size={22} />
                   <div className="relative">
                       <span className="absolute -top-1 -right-1 bg-primary w-2 h-2 rounded-full"></span>
                       {/* Heart icon placeholder */}
                        <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/></svg>
                   </div>
               </div>
          </div>
      </div>

      <div className="flex flex-1 overflow-hidden pb-16">
        {/* Sidebar */}
        <div className="w-24 bg-gray-50 overflow-y-auto no-scrollbar border-r border-gray-200">
          {SIDEBAR_ITEMS.map((item) => (
            <div
              key={item.id}
              onClick={() => setSelectedCategory(item.id)}
              className={`flex flex-col items-center justify-center py-4 px-1 border-b border-gray-100 cursor-pointer transition-colors ${
                selectedCategory === item.id ? 'bg-white border-l-4 border-l-primary' : 'bg-gray-50 text-gray-500'
              }`}
            >
              <div className="text-2xl mb-1">{item.icon}</div>
              <span className={`text-[10px] text-center leading-tight ${selectedCategory === item.id ? 'font-bold text-primary' : ''}`}>
                {item.name}
              </span>
            </div>
          ))}
        </div>

        {/* Content Area */}
        <div className="flex-1 overflow-y-auto p-3">
            <h2 className="text-xs text-gray-400 font-medium mb-3 uppercase tracking-wide">
                {SIDEBAR_ITEMS.find(i => i.id === selectedCategory)?.name}
            </h2>

            <div className="grid grid-cols-3 gap-3">
                {[1, 2, 3, 4, 5, 6].map((subItem) => (
                    <div key={subItem} className="flex flex-col items-center">
                        <div className="w-full aspect-square bg-gray-50 rounded-lg mb-2 p-2 flex items-center justify-center">
                            <img src={`https://picsum.photos/100/100?random=${300 + parseInt(selectedCategory) * 10 + subItem}`} className="max-w-full max-h-full object-contain mix-blend-multiply" />
                        </div>
                        <span className="text-[11px] text-center text-gray-700 leading-tight">Sub Category {subItem}</span>
                    </div>
                ))}
            </div>
            
            <div className="mt-6 border-t border-gray-100 pt-4">
                 <h3 className="font-bold text-sm mb-3">Popular in this category</h3>
                 <div className="grid grid-cols-2 gap-2">
                    {/* Reusing a simplified product card structure for variety */}
                     {[1,2].map(i => (
                         <div key={i} className="border border-gray-200 rounded p-2">
                             <img src={`https://picsum.photos/100/100?random=${400+i}`} className="w-full h-24 object-contain mb-2" />
                             <div className="font-bold text-sm">Product {i}</div>
                             <div className="text-primary font-bold text-xs">₹99</div>
                         </div>
                     ))}
                 </div>
            </div>
        </div>
      </div>
    </div>
  );
};

export default CategoryScreen;