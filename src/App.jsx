import React, { useState } from 'react';
import Home from './components/Home';
import Attractions from './components/Attractions';
import Contact from './components/Contact';
import Login from './components/Login';
import Register from './components/Register';

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [currentPage, setCurrentPage] = useState('home');
  const [authPage, setAuthPage] = useState('login'); 

  const handleLoginSuccess = () => {
    setIsLoggedIn(true);
    setCurrentPage('home');
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    setAuthPage('login');
  };

  const renderMainContent = () => {
    switch(currentPage) {
      case 'home':
        return <Home onStart={() => setCurrentPage('attractions')} />;
      case 'attractions':
        return <Attractions />;
      case 'contact':
        return <Contact />;
      default:
        return <Home />;
    }
  };

  if (!isLoggedIn) {
    if (authPage === 'login') {
      return <Login onLoginSuccess={handleLoginSuccess} onSwitchToRegister={() => setAuthPage('register')} />;
    } else {
      return <Register onSwitchToLogin={() => setAuthPage('login')} />;
    }
  }

  return (
    // ผสมสีพื้นหลังให้ละมุนตาด้วยเฉดธรรมชาติ Slate แซม Emerald อ่อน ๆ
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-emerald-50/20 to-slate-100 font-sans text-gray-900 selection:bg-emerald-200">
      
      {/* ส่วนหัวแถบเมนูโปร่งแสงแบบกระจกหรูหรา (Glassmorphism Navbar) */}
      <nav className="bg-emerald-950/90 backdrop-blur-md text-white shadow-lg sticky top-0 z-40 border-b border-emerald-800/30">
        <div className="max-w-6xl mx-auto px-4 py-4 flex justify-between items-center">
          <h1 className="text-2xl font-extrabold flex items-center gap-2 cursor-pointer tracking-wide" onClick={() => setCurrentPage('home')}>
            <span className="animate-pulse">🏕️</span> เที่ยวสระบุรี
          </h1>
          
          <div className="space-x-1 md:space-x-4 flex items-center">
            <button onClick={() => setCurrentPage('home')} className={`px-4 py-2 rounded-xl text-sm font-medium transition-all duration-300 ${currentPage === 'home' ? 'bg-emerald-600 text-white shadow-md' : 'text-emerald-100 hover:bg-emerald-800/60'}`}>หน้าแรก</button>
            <button onClick={() => setCurrentPage('attractions')} className={`px-4 py-2 rounded-xl text-sm font-medium transition-all duration-300 ${currentPage === 'attractions' ? 'bg-emerald-600 text-white shadow-md' : 'text-emerald-100 hover:bg-emerald-800/60'}`}>สถานที่ท่องเที่ยว</button>
            <button onClick={() => setCurrentPage('contact')} className={`px-4 py-2 rounded-xl text-sm font-medium transition-all duration-300 ${currentPage === 'contact' ? 'bg-emerald-600 text-white shadow-md' : 'text-emerald-100 hover:bg-emerald-800/60'}`}>ติดต่อ</button>
            
            <button onClick={handleLogout} className="ml-2 px-4 py-2 rounded-xl border border-red-500/40 text-red-300 text-sm font-medium hover:bg-red-600 hover:text-white hover:border-red-600 transition-all duration-300 shadow-sm">
              ออกจากระบบ
            </button>
          </div>
        </div>
      </nav>

      {/* เพิ่ม Animation ค่อยๆ เฟดเวลาเปลี่ยนสลับหน้าจอ */}
      <main className="animate-in fade-in zoom-in-95 duration-500">
        {renderMainContent()}
      </main>

      <footer className="bg-emerald-950 text-emerald-200/50 py-12 mt-20 text-center text-sm border-t border-emerald-900">
        <p className="font-medium">© 2026 Travel Saraburi Project. All rights reserved.</p>
        <p className="text-xs text-emerald-400/40 mt-1">สัมผัสธรรมชาติและศรัทธา ใกล้กรุงเพียงเอื้อมมือ</p>
      </footer>
    </div>
  );
}

export default App;