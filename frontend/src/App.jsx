import React from 'react';
import { Routes, Route, Navigate, useLocation } from 'react-router-dom';
import NavBar from './components/NavBar';
import Footer from './components/Footer';
import ScrollToTop from './components/ScrollToTop';
import WhatsAppButton from './components/WhatsAppButton';

// Public Guest Pages
import Home from './pages/Home';
import About from './pages/About';
import Packages from './pages/Packages';
import Contact from './pages/Contact';
import CustomerPortal from './pages/CustomerPortal';


// ERP Suite Pages
import ErpLogin from './pages/erp/ErpLogin';

export default function App() {
  const location = useLocation();
  const isLoginPage = location.pathname === '/erp/login';

  return (
    <div className="min-h-screen bg-[#f8fafc] text-primary flex flex-col font-poppins relative">
      {!isLoginPage && <ScrollToTop />}
      {!isLoginPage && <NavBar />}
      
      <main className="flex-1 flex flex-col">
        <Routes>
          {/* Guest Portal */}
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/packages" element={<Packages />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/booking" element={<CustomerPortal />} />

          {/* ERP Operations Suite */}
          <Route path="/erp" element={<Navigate to="/erp/login" replace />} />
          <Route path="/erp/login" element={<ErpLogin />} />
    

          {/* Legacy fallback */}
          <Route path="/owner" element={<Navigate to="/erp/login" replace />} />

        </Routes>
      </main>

      {!isLoginPage && <Footer />}
      {!isLoginPage && <WhatsAppButton />}
    </div>
  );
}