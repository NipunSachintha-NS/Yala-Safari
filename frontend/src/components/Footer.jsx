import React from 'react';
import { Link } from 'react-router-dom';
import { MapPin, Phone, Mail, Compass } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-primary text-slate-300 pt-16 pb-8 border-t border-[#1b3b26] mt-auto font-poppins">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-4 gap-10 pb-12 border-b border-white/10">
        
        {/* Brand Information */}
        <div>
          <div className="flex items-center gap-2 mb-3">
            <div className="bg-[#1b3b26] p-2 rounded-xl text-secondary border border-[#2d5e3f]">
              <Compass className="w-5 h-5" />
            </div>
            <h3 className="font-playfair text-xl font-bold text-white tracking-wide">
              YALA <span className="text-secondary italic">SAFARI</span>
            </h3>
          </div>
          <p className="text-xs text-slate-400 leading-relaxed font-poppins">
            Premier Yala National Park safari operator providing luxury modified jeeps and wildlife excursions since 2011.
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h4 className="font-playfair text-sm font-bold text-white mb-4 tracking-wide">Quick Navigation</h4>
          <ul className="space-y-2.5 text-xs font-poppins">
            <li>
              <Link to="/" className="hover:text-secondary transition-colors">Home Experience</Link>
            </li>
            <li>
              <Link to="/about" className="hover:text-secondary transition-colors">About Our Trackers</Link>
            </li>
            <li>
              <Link to="/packages" className="hover:text-secondary transition-colors">Safari Packages & Rates</Link>
            </li>
            <li>
              <Link to="/contact" className="hover:text-secondary transition-colors">Direct Contact & Location</Link>
            </li>
            <li>
              <Link to="/booking" className="hover:text-secondary transition-colors">Online Reservation</Link>
            </li>
          </ul>
        </div>

        {/* Operating Hours */}
        <div>
          <h4 className="font-playfair text-sm font-bold text-white mb-4 tracking-wide">Park Operations</h4>
          <div className="space-y-2 text-xs font-poppins text-slate-400">
            <p><strong className="text-white">Morning Drive Entry:</strong> 06:00 AM</p>
            <p><strong className="text-white">Afternoon Drive Entry:</strong> 02:30 PM</p>
            <p><strong className="text-white">Park Gate Closes:</strong> 06:00 PM</p>
            <p className="pt-2 text-secondary font-bold">24/7 Phone & WhatsApp Booking Desk</p>
          </div>
        </div>

        {/* Direct Contact */}
        <div>
          <h4 className="font-playfair text-sm font-bold text-white mb-4 tracking-wide">Palatupana Base</h4>
          <div className="space-y-2.5 text-xs font-poppins">
            <div className="flex items-start gap-2 text-slate-300">
              <MapPin className="w-4 h-4 text-secondary flex-shrink-0 mt-0.5" />
              <span>Main Palatupana Entrance Road, Yala, Sri Lanka</span>
            </div>
            <div className="flex items-center gap-2">
              <Phone className="w-4 h-4 text-secondary flex-shrink-0" />
              <a href="tel:+94771234567" className="text-white hover:text-secondary font-bold">
                +94 77 123 4567
              </a>
            </div>
            <div className="flex items-center gap-2">
              <Mail className="w-4 h-4 text-secondary flex-shrink-0" />
              <a href="mailto:info@lassayalasafari.com" className="text-slate-400 hover:text-white">
                info@yalasafari.com
              </a>
            </div>
          </div>
        </div>

      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-6 flex flex-col sm:flex-row justify-between items-center gap-2 text-xs text-slate-500 font-poppins">
        <span>&copy; {new Date().getFullYear()} Lassa Yala Safari. All rights reserved.</span>
      <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-1">
        <span>Registered Tourism Operator • DWC</span>
        <Link to="/photo-credits" className="text-slate-400 hover:text-secondary transition-colors">
          Photo Credits
        </Link>
        <Link to="/erp/login" className="text-slate-400 hover:text-secondary font-bold transition-colors">
          ERP Staff Login &rarr;
        </Link>
      </div>
    </div>

      
    </footer>
  );
}