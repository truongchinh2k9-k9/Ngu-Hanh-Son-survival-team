import React, { useState } from 'react';
import Header from './components/Header';
import { HomeView, AboutView, CuisineView, MapView, CommunityView, ContactView } from './components/Views';
import PriceChecker from './components/PriceChecker'; // Re-using pure component for specific view
import { ViewState } from './types';

const App: React.FC = () => {
  const [currentView, setView] = useState<ViewState>(ViewState.HOME);

  const renderContent = () => {
    switch (currentView) {
      case ViewState.HOME:
        return <HomeView setView={setView} />;
      case ViewState.ABOUT:
        return <AboutView />;
      case ViewState.CUISINE:
        return <CuisineView />;
      case ViewState.MAP:
        return <MapView />;
      case ViewState.PRICE_CHECK:
        return (
            <div className="container mx-auto px-4 py-12 max-w-4xl">
                 <PriceChecker />
            </div>
        );
      case ViewState.COMMUNITY:
        return <CommunityView />;
      case ViewState.BUSINESS:
        return <div className="p-12 text-center text-stone-500">Tính năng dành cho Doanh Nghiệp đang phát triển.</div>;
      case ViewState.CONTACT:
        return <ContactView />;
      default:
        return <HomeView setView={setView} />;
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-stone-50 font-sans text-stone-800">
      <Header currentView={currentView} setView={setView} />
      
      <main className="flex-grow">
        {renderContent()}
      </main>

      <footer className="bg-stone-900 text-stone-400 py-8 mt-12">
        <div className="container mx-auto px-4 text-center">
          <div className="mb-4 flex justify-center gap-6 font-bold text-stone-300">
            <span className="cursor-pointer hover:text-white" onClick={() => setView(ViewState.ABOUT)}>Về Chúng Tôi</span>
            <span className="cursor-pointer hover:text-white" onClick={() => setView(ViewState.CONTACT)}>Điều Khoản</span>
            <span className="cursor-pointer hover:text-white" onClick={() => setView(ViewState.BUSINESS)}>Dành Cho Đối Tác</span>
          </div>
          <p className="text-sm">© 2024 Cổng thông tin du lịch Ngũ Hành Sơn. All rights reserved.</p>
          <p className="text-xs mt-2 opacity-60">Một sản phẩm hỗ trợ cộng đồng.</p>
        </div>
      </footer>
    </div>
  );
};

export default App;
