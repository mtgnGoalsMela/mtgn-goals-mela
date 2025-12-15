import React from 'react';
import { Search, Mic, MapPin, ChevronDown, User, Wallet } from 'lucide-react';
import { CATEGORIES, PRODUCTS } from '../components/constants';
import ProductCard from '../components/ProductCard';

interface HomeScreenProps {
  onProfileClick: () => void;
}

const HomeScreen: React.FC<HomeScreenProps> = ({ onProfileClick }) => {
  return (
    <div className="pb-20">
      {/* Header Section */}
      <div className="bg-white sticky top-0 z-40 shadow-sm">
        {/* Flashing Title Bar */}
        <div className="bg-primary text-white text-center py-2">
            <h1 className="text-sm font-bold uppercase tracking-wider animate-flash">
              M.T.G.N GOALS MELA One-Stop
            </h1>
        </div>

        {/* Top Bar */}
        <div className="flex items-center justify-between px-3 py-2 bg-white border-b border-gray-100">
          <div className="flex items-center space-x-2">
            <button onClick={onProfileClick} className="w-9 h-9 bg-gray-600 rounded-full flex items-center justify-center text-white">
              <User size={20} />
            </button>
            <div className="flex flex-col">
              <span className="text-sm font-bold text-black flex items-center">
                Low Prices • More Saving
              </span>
              <div className="flex items-center text-xs text-gray-500">
                <span className="truncate max-w-[150px]">TOP FLOOR M.T.G.N GOAL...</span>
                <ChevronDown size={12} className="ml-1" />
              </div>
            </div>
          </div>
          <div className="flex items-center bg-gray-100 px-2 py-1 rounded-full border border-gray-200">
            <Wallet size={16} className="text-black mr-1" />
            <span className="font-bold text-sm">₹0</span>
          </div>
        </div>

        {/* Search Bar */}
        <div className="px-3 py-3">
          <div className="relative flex items-center">
            <input
              type="text"
              placeholder='Search "Moja"'
              className="w-full bg-white border border-gray-300 rounded-lg py-2.5 pl-4 pr-10 text-sm text-gray-700 shadow-sm focus:outline-none focus:border-primary transition-colors"
            />
            <div className="absolute right-3 flex items-center space-x-3 text-gray-500">
              <Search size={20} />
              <div className="h-5 w-[1px] bg-gray-300"></div>
              <Mic size={20} />
            </div>
          </div>
        </div>
      </div>

      {/* Category Circles */}
      <div className="bg-white pt-2 pb-2">
        <div className="flex overflow-x-auto no-scrollbar space-x-4 px-4">
          {CATEGORIES.map((cat) => (
            <div key={cat.id} className="flex flex-col items-center min-w-[60px]">
              <div className="w-14 h-14 rounded-full bg-pink-50 mb-1 overflow-hidden border border-pink-100 p-1">
                <img src={cat.image} alt={cat.name} className="w-full h-full object-cover rounded-full" />
              </div>
              <span className="text-[10px] text-gray-700 text-center font-medium leading-tight">{cat.name}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Banners */}
      <div className="p-3 bg-gradient-to-b from-primary-light to-transparent">
        <div className="grid grid-cols-2 gap-3 mb-4">
            <div className="bg-white rounded-xl shadow-sm p-3 flex flex-col items-center justify-between h-32 relative overflow-hidden">
                <span className="font-bold text-lg z-10">Rashan</span>
                <img src="https://picsum.photos/150/100?random=101" alt="Rashan" className="absolute bottom-0 right-0 w-24 h-24 object-contain" />
            </div>
            <div className="bg-[#B91C46] rounded-xl shadow-sm p-3 flex flex-col items-center justify-between h-32 text-white relative overflow-hidden">
                <span className="font-bold text-lg z-10 text-center w-full">Fashion & Home</span>
                 <img src="https://picsum.photos/150/100?random=102" alt="Fashion" className="absolute bottom-0 w-full h-20 object-cover opacity-80" />
            </div>
        </div>

        <div className="w-full h-24 bg-gradient-to-r from-amber-200 to-pink-200 rounded-lg mb-4 flex items-center justify-center relative overflow-hidden shadow-sm">
            <div className="absolute inset-0 opacity-20 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')]"></div>
             <div className="text-center z-10">
                 <h2 className="text-2xl font-serif text-primary font-bold">Maha</h2>
                 <h2 className="text-xl font-serif text-primary font-bold">Dhamaka Deals</h2>
             </div>
        </div>
      </div>

      {/* Product Grid */}
      <div className="px-2">
        <div className="grid grid-cols-2 gap-2">
          {PRODUCTS.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>

      {/* Wedding Store Banner */}
       <div className="mt-4 px-2">
         <div className="bg-pink-50 border border-pink-100 rounded-lg p-4 flex flex-col items-center text-center relative overflow-hidden">
             <h2 className="text-xl font-serif text-[#882d4d] font-bold mb-1">Wedding Store</h2>
             <div className="w-24 h-0.5 bg-[#882d4d] mb-2 opacity-50"></div>
             <div className="bg-white/50 px-4 py-1 rounded-full text-[#882d4d] text-xs font-semibold">
                 Dulhan Ki Saheli
             </div>
             {/* Decorative flowers mock */}
             <div className="absolute top-0 left-0 text-2xl opacity-50">🌸</div>
             <div className="absolute bottom-0 right-0 text-2xl opacity-50">🌸</div>
         </div>
       </div>

        {/* Category In Focus - Slide Show */}
        <div className="mt-4 mb-4">
             <h3 className="font-bold text-gray-800 text-lg mb-2 pl-4">Category In Focus</h3>
             <div className="flex overflow-x-auto no-scrollbar space-x-3 px-4 pb-4">
                 {[1, 2, 3, 4, 5].map(i => (
                     <div key={i} className="flex-shrink-0 w-32 bg-white rounded-xl p-3 flex flex-col items-center shadow-sm border border-gray-100">
                         {/* Circle Image */}
                         <div className="w-20 h-20 rounded-full overflow-hidden mb-2 shadow-inner">
                            <img 
                                src={`https://picsum.photos/200/200?random=${600+i}`} 
                                className="w-full h-full object-cover" 
                                alt={`Category ${i}`}
                            />
                         </div>
                         
                         {/* Price Pill */}
                         <div className="bg-[#B91C46] text-white text-xs font-bold px-4 py-1 rounded-full mb-2 shadow-sm">
                             From ₹{99 * i}
                         </div>
                         
                         {/* Category Name */}
                         <span className="text-sm text-gray-600 font-medium">Category {i}</span>
                     </div>
                 ))}
             </div>
        </div>

    </div>
  );
};

export default HomeScreen;