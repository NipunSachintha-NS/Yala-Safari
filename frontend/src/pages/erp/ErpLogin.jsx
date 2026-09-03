import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useToast } from '../../context/ToastContext';
import { ownerLogin } from '../../services/api';
import { Mail, Lock, Eye, EyeOff, ShieldCheck, Compass, ArrowRight } from 'lucide-react';
export default function ErpLogin() {
  const navigate = useNavigate();
  const { addToast } = useToast();

  const [formData, setFormData] = useState({
    email: 'admin@yala.com',
    password: 'admin123',
    remember: true,
  });
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const response = await ownerLogin({
        email: formData.email.trim(),
        password: formData.password,
      });

      localStorage.setItem('owner_token', response.data.token);
      addToast('Welcome back, Admin! Access authorized.', 'success');
      navigate('/erp/dashboard');
    } catch (error) {
      const message = error.response?.data?.message
        || 'Invalid credentials. Use admin@yala.com / admin123';
      addToast(message, 'error');
    } finally {
      setLoading(false);
    }
  };
  

  return (
    <div className="min-h-screen w-full flex items-center justify-center px-4 font-poppins bg-[#f8fafc]">
      <div className="bg-card-white border border-slate-200 w-full max-w-md p-8 rounded-3xl shadow-xl">
        
        {/* Brand Icon Header */}
        <div className="w-14 h-14 bg-primary text-secondary rounded-2xl flex items-center justify-center mx-auto mb-5 border border-[#2d5e3f] shadow-md">
          <Compass className="w-7 h-7" />
        </div>

        <div className="text-center mb-8">
          <h1 className="font-playfair text-2xl sm:text-3xl font-bold text-primary mt-1">
            YALA ERP Portal
          </h1>
        </div>

        {/* Email & Password Form */}
        <form onSubmit={handleSubmit} className="space-y-4 font-poppins">
          
          {/* Email Input */}
          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1.5 uppercase tracking-wider font-poppins">
              Email Address
            </label>
            <div className="relative">
              <input
                type="email"
                required
                placeholder="admin@yala.com"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                className="w-full pl-10 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-xs text-primary focus:outline-none focus:border-secondary font-poppins transition-colors"
              />
              <Mail className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            </div>
          </div>

          {/* Password Input */}
          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1.5 uppercase tracking-wider font-poppins">
              Password
            </label>
            <div className="relative">
              <input
                type={showPassword ? 'text' : 'password'}
                required
                placeholder="••••••••••••"
                value={formData.password}
                onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                className="w-full pl-10 pr-10 py-3 bg-slate-50 border border-slate-200 rounded-xl text-xs text-primary focus:outline-none focus:border-secondary font-poppins transition-colors"
              />
              <Lock className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-primary transition-colors"
              >
                {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>
          </div>

          {/* Direct Autofill Button for Quick Testing */}
          <div className="flex items-center justify-between text-xs pt-1 font-poppins">
            <label className="flex items-center gap-2 cursor-pointer text-slate-600">
              <input
                type="checkbox"
                checked={formData.remember}
                onChange={(e) => setFormData({ ...formData, remember: e.target.checked })}
                className="w-4 h-4 text-secondary rounded border-slate-300 focus:ring-secondary accent-secondary"
              />
              <span>Remember session</span>
            </label>
            <button
              type="button"
              onClick={() => setFormData({ email: 'admin@yala.com', password: 'admin123', remember: true })}
              className="text-secondary hover:underline font-bold text-[11px]"
            >
              Reset to default
            </button>
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            disabled={loading}
            className="w-full mt-2 bg-primary hover:bg-[#1b3b26] text-white font-bold py-3.5 rounded-xl text-xs uppercase tracking-wider transition-all flex items-center justify-center gap-2 shadow-md font-poppins"
          >
            <span>{loading ? 'Authenticating...' : 'Sign In'}</span>
          </button>
        </form>


      </div>
    </div>
  );
}
