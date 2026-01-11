
import React, { useState, useEffect } from 'react';
import { ShoppingBag, Search, User, Menu } from 'lucide-react';

const Navbar: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-700 ${isScrolled ? 'bg-black/90 backdrop-blur-2xl py-4 border-b border-white/10' : 'bg-transparent py-8'}`}>
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        <div className="flex gap-10 text-[9px] font-heading tracking-[0.4em] hidden lg:flex">
          <a href="#" className="hover:text-white transition-colors opacity-50 hover:opacity-100 relative group">
            SHOP
            <span className="absolute -bottom-1 left-0 w-0 h-[1px] bg-white group-hover:w-full transition-all duration-300"></span>
          </a>
          <a href="#" className="hover:text-white transition-colors opacity-50 hover:opacity-100 relative group">
            DROPS
            <span className="absolute -bottom-1 left-0 w-0 h-[1px] bg-white group-hover:w-full transition-all duration-300"></span>
          </a>
          <a href="#" className="hover:text-white transition-colors opacity-50 hover:opacity-100 relative group">
            TRIBE
            <span className="absolute -bottom-1 left-0 w-0 h-[1px] bg-white group-hover:w-full transition-all duration-300"></span>
          </a>
        </div>
        
        <div className="lg:hidden">
          <Menu className="w-5 h-5 cursor-pointer text-zinc-400" />
        </div>

        <div className="absolute left-1/2 -translate-x-1/2 flex items-center gap-4 group cursor-pointer">
          <h1 className="text-sm md:text-xl font-heading tracking-[0.6em] font-bold text-white transition-all group-hover:tracking-[0.8em] group-hover:scale-110">LES APACHE</h1>
        </div>

        <div className="flex items-center gap-6">
          <Search className="w-4 h-4 cursor-pointer hover:text-white transition-colors opacity-40 hover:opacity-100" />
          <User className="w-4 h-4 cursor-pointer hover:text-white transition-colors opacity-40 hover:opacity-100" />
          <div className="relative cursor-pointer group">
            <ShoppingBag className="w-4 h-4 group-hover:text-white transition-colors opacity-40 group-hover:opacity-100" />
            <span className="absolute -top-2 -right-2 bg-white text-black text-[7px] w-3.5 h-3.5 rounded-full flex items-center justify-center font-black">2</span>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
