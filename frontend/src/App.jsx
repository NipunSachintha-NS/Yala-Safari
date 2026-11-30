import React from 'react';
import { Routes, Route, Navigate, useLocation } from 'react-router-dom';
import NavBar from './components/Navbar';
import Footer from './components/Footer';
import ScrollToTop from './components/ScrollToTop';
import WhatsAppButton from './components/WhatsAppButton';

// Public Guest Pages
import Home from './pages/Home';
import About from './pages/About';
import Packages from './pages/Packages';
import Contact from './pages/Contact';
import CustomerPortal from './pages/CustomerPortal';
import PhotoCredits from './pages/PhotoCredits';

// ERP Suite Pages
import ErpLogin from './pages/erp/ErpLogin';
import ErpDashboard from './pages/erp/ErpDashboard';

//Agent
import SafariAIAssistant from './components/SafariAIAssistant';

export default function App() {
  const location = useLocation();
  const isErpRoute = location.pathname.startsWith('/erp') || location.pathname.startsWith('/owner');

  return (
    <div className="min-h-screen bg-[#f8fafc] text-primary flex flex-col font-poppins relative">
      {!isErpRoute && <ScrollToTop />}
      {!isErpRoute && <NavBar />}
      
      <main className="flex-1 flex flex-col">
        <Routes>
          {/* Guest Portal */}
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/packages" element={<Packages />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/booking" element={<CustomerPortal />} />
          <Route path="/photo-credits" element={<PhotoCredits />} />

          {/* ERP Operations Suite */}
          <Route path="/erp" element={<Navigate to="/erp/login" replace />} />
          <Route path="/erp/login" element={<ErpLogin />} />
          <Route path="/erp/login/dashboard" element={<Navigate to="/erp/dashboard" replace />} />
          <Route path="/erp/dashboard" element={<ErpDashboard />} />

          {/* Legacy fallback */}
          <Route path="/owner" element={<Navigate to="/erp/login" replace />} />
        </Routes>
      </main>

      {!isErpRoute && <Footer />}
      {!isErpRoute && <WhatsAppButton />}
      {!isErpRoute && <SafariAIAssistant />}
    </div>
  );
}
