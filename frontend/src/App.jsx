import React from 'react';
import { Routes, Route } from 'react-router-dom';
import NavBar from './components/Navbar';
import Footer from './components/Footer';
import ScrollToTop from './components/ScrollToTop';
import Home from './pages/Home';
import About from './pages/About';
import Packages from './pages/Packages';
import Contact from './pages/Contact';
import CustomerPortal from './pages/CustomerPortal';
import WhatsAppButton from './components/WhatsAppButton';


export default function App() {
  return (
    <div className="min-h-screen bg-[#f8fafc] text-primary flex flex-col font-poppins">
      <ScrollToTop />
      <NavBar />
      <main className="flex-1">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/packages" element={<Packages />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/booking" element={<CustomerPortal />} />
        </Routes>
      </main>
      <Footer />
      <WhatsAppButton />
    </div>
  );
}