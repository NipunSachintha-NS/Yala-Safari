import React, { useState } from 'react';
import Navbar from './components/Navbar';


export default function App() {
  const [activeTab, setActiveTab] = useState('customer');

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col font-sans">
      <Navbar activeTab={activeTab} setActiveTab={setActiveTab} />
    </div>
  );
}