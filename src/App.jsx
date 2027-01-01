import React, { useState, useCallback } from 'react';
import Header from './components/Header.jsx';
import Footer from './components/Footer.jsx';
import HomePage from './pages/HomePage.jsx';
import ServicesPage from './pages/ServicesPage.jsx';
import BookLoadPage from './pages/BookLoadPage.jsx';
import AboutPage from './pages/AboutPage.jsx';
import ContactPage from './pages/ContactPage.jsx';
import DispatchGlassSection from './pages/DispatchGlassSection.jsx';

export default function App() {
  const [currentPage, setCurrentPage] = useState('home');
  const [toast, setToast] = useState('');

  const handleNavigate = useCallback((page) => {
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const showToast = useCallback((message) => {
    setToast(message);
    setTimeout(() => setToast(''), 3200);
  }, []);

  return (
    <div className="flex min-h-screen flex-col bg-slate-50 text-slate-900">
      <Header currentPage={currentPage} onNavigate={handleNavigate} />

      <main className="flex-1">
        {currentPage === 'home' && <HomePage onNavigate={handleNavigate} />}
        {currentPage === 'dispatch-glass' && (
          <DispatchGlassSection onNavigate={handleNavigate} />
        )}
        {currentPage === 'services' && <ServicesPage onNavigate={handleNavigate} />}
        {currentPage === 'book' && <BookLoadPage onNotify={showToast} />}
        {currentPage === 'about' && <AboutPage onNavigate={handleNavigate} />}
        {currentPage === 'contact' && <ContactPage onNotify={showToast} />}
      </main>

      <Footer onNavigate={handleNavigate} />

      {toast && (
        <div className="fixed bottom-6 right-6 z-50 rounded-xl bg-[#0b1f33] px-5 py-3.5 text-sm font-semibold text-white shadow-xl">
          {toast}
        </div>
      )}
    </div>
  );
}