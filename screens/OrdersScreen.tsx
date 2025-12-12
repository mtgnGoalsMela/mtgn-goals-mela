import React from 'react';
import { ORDERS } from '../components/constants';
import { Search, ChevronRight } from 'lucide-react';
import { Order } from '../types';

const OrderItem: React.FC<{ order: Order }> = ({ order }) => {
    const isDelivered = order.status === 'Delivered';
    const isRefunded = order.status === 'Refunded';
    
    return (
        <div className="bg-white p-4 mb-2 shadow-sm">
            <div className="flex items-start">
                <div className="relative w-16 h-16 bg-gray-100 rounded mr-3 flex-shrink-0">
                     <img src={order.items[0].image} alt="item" className="w-full h-full object-cover rounded" />
                     {order.items.length > 1 && (
                         <div className="absolute -bottom-1 -right-1 bg-gray-800 text-white text-[10px] px-1 rounded">+{order.items.length - 1}</div>
                     )}
                </div>
                <div className="flex-1">
                     <div className="flex justify-between items-start">
                         <div className="text-gray-500 text-xs mb-1">Order {order.id}</div>
                         {isDelivered && <img src="https://picsum.photos/30/30?random=88" className="w-8 h-8 rounded-full object-contain" alt="badge"/>} 
                     </div>
                     <div className="font-medium text-sm text-gray-800 mb-1">
                        {order.status}
                     </div>
                     <div className="text-xs text-gray-500">
                         {isDelivered ? `Delivered on ${order.date}` : `Updated on ${order.date}`}
                     </div>
                </div>
            </div>
            
            <div className="mt-3 pt-3 border-t border-gray-100 flex justify-between items-center">
                <div className="flex items-center space-x-2">
                    {isDelivered && (
                        <div className="w-4 h-4 rounded-full bg-green-500 flex items-center justify-center">
                            <svg className="w-3 h-3 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" /></svg>
                        </div>
                    )}
                    {isRefunded && (
                        <div className="w-4 h-4 rounded-full bg-orange-400 flex items-center justify-center">
                            <svg className="w-3 h-3 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" /></svg>
                        </div>
                    )}
                    <span className="text-sm font-medium text-gray-700">
                        {isRefunded ? `₹${order.total} Refunded in your account.` : `COD ₹${order.total}`}
                    </span>
                </div>
                <ChevronRight size={16} className="text-gray-400" />
            </div>
        </div>
    );
};

const OrdersScreen: React.FC = () => {
  return (
    <div className="bg-gray-100 min-h-screen pb-20">
       <div className="bg-white p-4 shadow-sm sticky top-0 z-10">
           <h1 className="text-xl font-bold text-gray-800">Orders</h1>
       </div>
       
       <div className="flex space-x-2 p-3 overflow-x-auto no-scrollbar">
           <button className="bg-black text-white px-4 py-1.5 rounded-full text-sm whitespace-nowrap">All Orders</button>
           <button className="bg-white border border-gray-300 text-gray-700 px-4 py-1.5 rounded-full text-sm whitespace-nowrap">Returns</button>
       </div>

       <div className="mt-1">
           {ORDERS.map(order => (
               <OrderItem key={order.id} order={order} />
           ))}
       </div>
    </div>
  );
};

export default OrdersScreen;