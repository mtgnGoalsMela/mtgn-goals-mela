import React from 'react';
import { Home, LayoutGrid, ShoppingBag } from 'lucide-react';
import { Tab } from '../types';

interface BottomNavProps {
  activeTab: Tab;
  onTabChange: (tab: Tab) => void;
}

const BottomNav: React.FC<BottomNavProps> = ({ activeTab, onTabChange }) => {
  return (
    <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 h-16 flex items-center justify-around z-50 pb-safe">
      <button
        onClick={() => onTabChange(Tab.HOME)}
        className={`flex flex-col items-center justify-center w-full h-full ${
          activeTab === Tab.HOME ? 'text-primary' : 'text-gray-600'
        }`}
      >
        <Home size={24} strokeWidth={activeTab === Tab.HOME ? 2.5 : 2} />
        <span className="text-[10px] mt-1 font-medium">Home</span>
      </button>

      <button
        onClick={() => onTabChange(Tab.CATEGORY)}
        className={`flex flex-col items-center justify-center w-full h-full ${
          activeTab === Tab.CATEGORY ? 'text-primary' : 'text-gray-600'
        }`}
      >
        <LayoutGrid size={24} strokeWidth={activeTab === Tab.CATEGORY ? 2.5 : 2} />
        <span className="text-[10px] mt-1 font-medium">Category</span>
      </button>

      <button
        onClick={() => onTabChange(Tab.ORDERS)}
        className={`flex flex-col items-center justify-center w-full h-full ${
          activeTab === Tab.ORDERS ? 'text-primary' : 'text-gray-600'
        }`}
      >
        <ShoppingBag size={24} strokeWidth={activeTab === Tab.ORDERS ? 2.5 : 2} />
        <span className="text-[10px] mt-1 font-medium">Orders</span>
      </button>
    </div>
  );
};

export default BottomNav;