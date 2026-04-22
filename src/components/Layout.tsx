import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion } from 'motion/react';
import { Building2, Phone, Mail, MapPin, Menu, X } from 'lucide-react';

export default function Layout({ children }: { children: React.ReactNode }) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close mobile menu on route change
  useEffect(() => {
    setIsMobileMenuOpen(false);
    window.scrollTo(0, 0);
  }, [location.pathname]);

  return (
    <div className="min-h-screen font-sans text-slate-800 bg-slate-50 flex flex-col">
      {/* Top Bar */}
      <div className="bg-[#0A2558] text-white py-2 px-4 md:px-8 text-sm hidden md:flex justify-between items-center">
        <div className="flex items-center space-x-6">
          <div className="flex items-center space-x-2">
            <Phone size={16} className="text-[#00AEEF]" />
            <span>018-324 0560</span>
          </div>
          <div className="flex items-center space-x-2">
            <Mail size={16} className="text-[#00AEEF]" />
            <span>info.procleaning72@gmail.com</span>
          </div>
        </div>
        <div className="flex items-center space-x-2">
          <MapPin size={16} className="text-[#00AEEF]" />
          <span>E-2-22, IOI Boulevard, Puchong, Selangor</span>
        </div>
      </div>

      {/* Navbar */}
      <nav className={`sticky top-0 z-50 transition-all duration-300 ${isScrolled ? 'bg-white shadow-md h-16' : 'bg-white/95 backdrop-blur-sm h-20'} px-4 md:px-8 flex items-center`}>
        <div className="max-w-7xl mx-auto w-full flex justify-between items-center relative">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-2 relative z-50">
            {/* The image is absolutely positioned so it can overhang the navbar container */}
            <img 
              src="https://i.imgur.com/zBmPUID.png" 
              alt="Pro Cleaning Services Logo" 
              className={`absolute top-1/2 -translate-y-1/2 transition-all duration-300 object-contain origin-left ${isScrolled ? 'h-20 md:h-24' : 'h-28 md:h-36 drop-shadow-lg'}`}
              referrerPolicy="no-referrer"
            />
            {/* Invisible placeholder to maintain width in the flex layout since the img is absolute */}
            <div className={`transition-all duration-300 ${isScrolled ? 'w-24 md:w-32' : 'w-36 md:w-48'}`}></div>
          </Link>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-8 font-medium text-slate-600">
            <Link to="/" className="hover:text-[#00AEEF] transition-colors">Home</Link>
            <Link to="/about" className="hover:text-[#00AEEF] transition-colors">About Us</Link>
            <Link to="/#services" className="hover:text-[#00AEEF] transition-colors">Services</Link>
            <Link to="/contact" className="hover:text-[#00AEEF] transition-colors">Contact</Link>
            <Link to="/contact" className="bg-[#00AEEF] hover:bg-[#0095cc] text-white px-6 py-2.5 rounded-full font-semibold transition-all duration-300 hover:shadow-lg hover:shadow-[#00AEEF]/40 hover:-translate-y-0.5">
              Get a Quote
            </Link>
          </div>

          {/* Mobile Menu Toggle */}
          <button 
            className="md:hidden text-[#0A2558]"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>

          {isMobileMenuOpen && (
            <motion.div 
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              className="md:hidden absolute top-full left-0 w-full bg-white shadow-xl border-t border-slate-100 py-4 px-4 flex flex-col space-y-4 font-medium"
            >
              <Link to="/" className="block py-2 text-slate-600">Home</Link>
              <Link to="/about" className="block py-2 text-slate-600">About Us</Link>
              <Link to="/#services" className="block py-2 text-slate-600">Services</Link>
              <Link to="/contact" className="block py-2 text-slate-600">Contact</Link>
              <Link to="/contact" className="bg-[#0A2558] hover:bg-[#0f3680] text-white text-center px-6 py-3 rounded-lg font-semibold mt-4 transition-all duration-300 hover:shadow-lg hover:-translate-y-0.5">
                Get a Quote
              </Link>
            </motion.div>
          )}
      </nav>

      {/* Main Content */}
      <main className="flex-grow">
        {children}
      </main>

      {/* Footer */}
      <footer className="bg-[#051330] text-slate-300 py-12 border-t border-white/10 mt-auto">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 mb-10">
            <div className="col-span-1 lg:col-span-2">
              <div className="flex items-center space-x-2 mb-6">
                <img 
                  src="https://i.imgur.com/zBmPUID.png" 
                  alt="Pro Cleaning Services Logo" 
                  className="h-28 md:h-36 w-auto object-contain bg-white/5 rounded-xl p-3"
                  referrerPolicy="no-referrer"
                />
              </div>
              <p className="text-slate-400 max-w-md mb-6 leading-relaxed">
                Dedicated to providing exceptional cleaning services for residential, commercial, and industrial properties. We create clean, hygienic, and safe environments.
              </p>
              <div className="text-sm text-slate-500">
                <p>Owned by: <span className="text-white font-medium">Pro Venture</span></p>
                <p>Company Reg No: 202403077152 (AS0476641-A)</p>
                <p className="mt-2 text-slate-400">
                  E-2-22, Block E, Second Floor, IOI Boulevard,<br />
                  Jalan Kenari 6, Bandar Puchong Jaya,<br />
                  47100 Puchong, Selangor
                </p>
              </div>
            </div>
            
            <div>
              <h4 className="text-white font-bold text-lg mb-6">Quick Links</h4>
              <ul className="space-y-3">
                <li><Link to="/" className="hover:text-[#00AEEF] transition-colors">Home</Link></li>
                <li><Link to="/about" className="hover:text-[#00AEEF] transition-colors">About Us</Link></li>
                <li><Link to="/#services" className="hover:text-[#00AEEF] transition-colors">Our Services</Link></li>
                <li><Link to="/contact" className="hover:text-[#00AEEF] transition-colors">Contact Us</Link></li>
              </ul>
            </div>
            
            <div>
              <h4 className="text-white font-bold text-lg mb-6">Our Services</h4>
              <ul className="space-y-3">
                <li><Link to="/#services" className="hover:text-[#00AEEF] transition-colors">Office Cleaning</Link></li>
                <li><Link to="/#services" className="hover:text-[#00AEEF] transition-colors">Property Cleaning</Link></li>
                <li><Link to="/#services" className="hover:text-[#00AEEF] transition-colors">Facade Cleaning</Link></li>
                <li><Link to="/#services" className="hover:text-[#00AEEF] transition-colors">Deep Cleaning</Link></li>
              </ul>
            </div>
          </div>
          
          <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center text-sm text-slate-500">
            <p>&copy; {new Date().getFullYear()} Pro Cleaning Services. All rights reserved.</p>
            <p className="mt-2 md:mt-0">Designed for Excellence</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
