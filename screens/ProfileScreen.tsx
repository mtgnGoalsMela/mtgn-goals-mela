import React from 'react';
import { ChevronRight, Settings, LogOut, MapPin, CreditCard, Info, Shield, RotateCcw } from 'lucide-react';

const ProfileMenuItem: React.FC<{ icon: React.ReactNode, label: string, onClick?: () => void }> = ({ icon, label, onClick }) => (
    <div onClick={onClick} className="flex items-center justify-between p-4 bg-white border-b border-gray-100 active:bg-gray-50">
        <div className="flex items-center space-x-4">
            <div className="text-gray-600 bg-gray-100 p-2 rounded-full">
                {icon}
            </div>
            <span className="text-sm font-medium text-gray-700">{label}</span>
        </div>
        <ChevronRight size={16} className="text-gray-400" />
    </div>
);

const ProfileScreen: React.FC<{ onBack: () => void }> = ({ onBack }) => {
  return (
    <div className="bg-gray-100 min-h-screen pb-20">
      <div className="bg-white p-4 sticky top-0 z-10 flex items-center shadow-sm">
           <button onClick={onBack} className="mr-3">
               <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M19 12H5M12 19l-7-7 7-7"/></svg>
           </button>
           <h1 className="text-lg font-bold">Settings</h1>
      </div>

      <div className="p-4">
          <div className="bg-white rounded-lg p-4 flex items-center justify-between mb-4 shadow-sm">
               <div className="flex items-center space-x-3">
                   <div className="w-12 h-12 rounded-full bg-blue-100 overflow-hidden">
                       <img src="https://picsum.photos/100/100?random=999" alt="User" className="w-full h-full object-cover" />
                   </div>
                   <div>
                       <h2 className="font-bold text-gray-800">Master Tulshi Yadav</h2>
                       <p className="text-sm text-gray-500">+91- 7503873109</p>
                   </div>
               </div>
               <span className="text-xs text-primary font-bold">Edit</span>
          </div>

          <div className="bg-white rounded-lg overflow-hidden shadow-sm mb-4">
             <ProfileMenuItem icon={<span className="font-bold text-xs">Aあ</span>} label="Select Language" />
             <ProfileMenuItem icon={<MapPin size={18} />} label="Saved Addresses" />
             <ProfileMenuItem icon={<CreditCard size={18} />} label="Bank & UPI details" />
          </div>

          <div className="bg-white rounded-lg overflow-hidden shadow-sm mb-4">
             <ProfileMenuItem icon={<Info size={18} />} label="About us" />
             <ProfileMenuItem icon={<Shield size={18} />} label="Privacy Policy" />
             <ProfileMenuItem icon={<RotateCcw size={18} />} label="Return Policy" />
          </div>

          <div className="bg-white rounded-lg overflow-hidden shadow-sm">
             <ProfileMenuItem icon={<LogOut size={18} color="red" />} label="Logout" />
          </div>

           <div className="mt-8 text-center text-gray-400 text-xs">
              <p className="mb-1">Made with ❤️</p>
              <p>App version 1.42.9 (272)</p>
           </div>
           
           <button className="mt-4 w-full py-3 bg-gray-200 text-gray-600 rounded-lg text-sm font-medium flex items-center justify-center">
              <span className="mr-2">🗑️</span> Delete Account
           </button>
      </div>
    </div>
  );
};

export default ProfileScreen;