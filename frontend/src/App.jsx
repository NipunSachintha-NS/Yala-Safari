import React from 'react';
import { Routes, Route } from 'react-router-dom';
import NavBar from './components/Navbar';
import Home from './pages/Home';
import About from './pages/About';


export default function App() {
  return (
    <div className="min-h-screen bg-[#f8fafc] text-primary flex flex-col font-sans">
      <NavBar />
      <main className="flex-1">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About/>} />
        </Routes>
      </main>
    </div>
  );
}