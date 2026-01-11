
import React, { useState, useEffect } from 'react';
import { ShoppingBag, Search, User, Menu } from 'lucide-react';

const Navbar: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [brandName, setBrandName] = useState("LES APACHE");

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    
    // Charger le nom personnalisé
    const savedName = localStorage.getItem('apache_brand_name');
    if (savedName) setBrandName(savedName);

    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-1000 ${isScrolled ? 'bg-black/80 backdrop-blur-3xl py-4 border-b border-white/5' : 'bg-transparent py-10'}`}>
      <div className="max-w-7xl mx-auto px-10 flex items-center justify-between">
        <div className="flex gap-12 text-[10px] font-heading tracking-[0.5em] hidden lg:flex font-light">
          <a href="#" className="text-zinc-500 hover:text-white transition-all duration-500 relative group">
            COLLECTIONS
            <span className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-0 h-[1px] bg-white group-hover:w-full transition-all duration-700"></span>
          </a>
          <a href="#" className="text-zinc-500 hover:text-white transition-all duration-500 relative group">
            ARCHIVE
            <span className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-0 h-[1px] bg-white group-hover:w-full transition-all duration-700"></span>
          </a>
        </div>
        
        <div className="lg:hidden">
          <Menu className="w-5 h-5 cursor-pointer text-zinc-500" />
        </div>

        <div className="absolute left-1/2 -translate-x-1/2 flex flex-col items-center group cursor-pointer">
          <h1 className="text-xl md:text-2xl font-heading tracking-[1em] font-black text-white transition-all group-hover:tracking-[1.2em] chrome-text uppercase whitespace-nowrap">
            {brandName}
          </h1>
        </div>

        <div className="flex items-center gap-8">
          <Search className="w-4 h-4 cursor-pointer text-zinc-500 hover:text-white transition-all" />
          <User className="w-4 h-4 cursor-pointer text-zinc-500 hover:text-white transition-all" />
          <div className="relative cursor-pointer group">
            <ShoppingBag className="w-4 h-4 text-zinc-500 group-hover:text-white transition-all" />
            <span className="absolute -top-2 -right-2 bg-white text-black text-[7px] w-3.5 h-3.5 rounded-full flex items-center justify-center font-black">0</span>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
