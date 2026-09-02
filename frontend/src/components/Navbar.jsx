import { useState } from 'react';
import { Link } from 'react-router-dom';

const NavBar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  return (
    <nav className="bg-card-white text-primary z-50 sticky top-0 w-full shadow-sm border-b border-gray-100">
      <div className="flex justify-between items-center px-4 sm:px-6 md:px-10 lg:px-16 py-4 max-w-screen-2xl mx-auto">
        
        {/* Brand Logo */}
        <Link to="/" className="flex-shrink-0 flex items-center gap-2">
          <img 
            src="/logo.webp" 
            alt="Lassa Safari Logo"  
            className="h-10 sm:h-12 w-auto object-contain"
            onError={(e) => {
              e.target.style.display = 'none';
              e.target.nextSibling.style.display = 'block';
            }}
          />
          <span className="hidden text-xl font-black tracking-tight text-primary">
            YALA <span className="text-secondary">SAFARI</span>
          </span>
        </Link>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center gap-8 lg:gap-12">
          <ul className="flex gap-8 lg:gap-10 text-sm lg:text-base font-bold items-center">
            <li>
              <Link to="/" className="text-primary hover:text-secondary transition-colors whitespace-nowrap">
                Home
              </Link>
            </li>
            <li>
              <Link to="/about" className="text-primary hover:text-secondary transition-colors whitespace-nowrap">
                About
              </Link>
            </li>
            <li>
              <Link to="/packages" className="text-primary hover:text-secondary transition-colors whitespace-nowrap">
                Packages
              </Link>
            </li>
            <li>
              <Link to="/contact" className="text-primary hover:text-secondary transition-colors whitespace-nowrap">
                Contact
              </Link>
            </li>
          </ul>

          <Link 
            to="/booking" 
            className="px-5 py-2.5 rounded-xl text-card-white text-xs lg:text-sm font-bold bg-secondary hover:bg-primary shadow-md shadow-secondary/20 transition-all whitespace-nowrap"
          >
            Book Now
          </Link>
        </div>

        {/* Mobile Menu Button */}
        <button 
          className="md:hidden flex flex-col gap-1.5 w-8 h-8 justify-center items-center flex-shrink-0 focus:outline-none"
          onClick={toggleMenu}
          aria-label="Toggle menu"
        >
          <span className={`w-6 h-0.5 bg-primary transition-all duration-300 ${isMenuOpen ? 'rotate-45 translate-y-2' : ''}`}></span>
          <span className={`w-6 h-0.5 bg-primary transition-all duration-300 ${isMenuOpen ? 'opacity-0' : ''}`}></span>
          <span className={`w-6 h-0.5 bg-primary transition-all duration-300 ${isMenuOpen ? '-rotate-45 -translate-y-2' : ''}`}></span>
        </button>
      </div>

      {/* Mobile Dropdown Menu */}
      <div className={`md:hidden overflow-hidden transition-all duration-300 bg-card-white border-t border-gray-100 ${isMenuOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'}`}>
        <ul className="flex flex-col gap-3 px-6 py-5 text-sm font-bold">
          <li>
            <Link to="/" onClick={() => setIsMenuOpen(false)} className="block py-1 hover:text-secondary border-b border-gray-50">
              Home
            </Link>
          </li>
          <li>
            <Link to="/about" onClick={() => setIsMenuOpen(false)} className="block py-1 hover:text-secondary border-b border-gray-50">
              About
            </Link>
          </li>
          <li>
            <Link to="/packages" onClick={() => setIsMenuOpen(false)} className="block py-1 hover:text-secondary border-b border-gray-50">
              Packages
            </Link>
          </li>
          <li>
            <Link to="/contact" onClick={() => setIsMenuOpen(false)} className="block py-1 hover:text-secondary border-b border-gray-50">
              Contact
            </Link>
          </li>
          <li className="pt-2">
            <Link 
              to="/booking" 
              onClick={() => setIsMenuOpen(false)}
              className="w-full bg-secondary text-card-white py-2.5 rounded-xl hover:bg-primary transition-colors block text-center text-xs font-bold shadow-md shadow-secondary/20"
            >
              Book Now
            </Link>
          </li>
        </ul>
      </div>
    </nav>
  );
};

export default NavBar;