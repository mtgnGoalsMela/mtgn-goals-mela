import React, { useState } from 'react';
import { Tab } from './types';
import HomeScreen from './screens/HomeScreen';
import CategoryScreen from './screens/CategoryScreen';
import OrdersScreen from './screens/OrdersScreen';
import ProfileScreen from './screens/ProfileScreen';
import BottomNav from './components/BottomNav';

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState<Tab>(Tab.HOME);
  
  // A helper to render content based on current tab
  const renderContent = () => {
    switch (activeTab) {
      case Tab.HOME:
        return <HomeScreen onProfileClick={() => setActiveTab(Tab.PROFILE)} />;
      case Tab.CATEGORY:
        return <CategoryScreen />;
      case Tab.ORDERS:
        return <OrdersScreen />;
      case Tab.PROFILE:
        // Profile handles its own back navigation to Home
        return <ProfileScreen onBack={() => setActiveTab(Tab.HOME)} />;
      default:
        return <HomeScreen onProfileClick={() => setActiveTab(Tab.PROFILE)} />;
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 max-w-md mx-auto shadow-2xl relative overflow-hidden">
      {/* Main Content Area */}
      <div className="h-full overflow-y-auto no-scrollbar">
        {renderContent()}
      </div>

      {/* Bottom Navigation - Only show if not in Profile/Settings */}
      {activeTab !== Tab.PROFILE && (
        <BottomNav activeTab={activeTab} onTabChange={setActiveTab} />
      )}
    </div>
  );
};

export default App;