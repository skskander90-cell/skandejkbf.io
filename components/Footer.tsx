
import React from 'react';
import { Instagram, Twitter, Facebook } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-black py-32 px-6 border-t border-white/5">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-16">
        <div className="col-span-1 md:col-span-2 space-y-8">
          <h2 className="text-3xl font-heading tracking-[0.6em] font-bold text-white chrome-text">LES APACHE</h2>
          <p className="text-zinc-600 text-[11px] max-w-sm leading-relaxed tracking-[0.2em] uppercase">
            EXPLORING THE BOUNDARIES OF DIGITAL AND PHYSICAL FASHION. <br/>
            JOIN THE TRIBE FOR EXCLUSIVE DROPS.
          </p>
          <div className="flex gap-6">
            <Instagram className="w-5 h-5 cursor-pointer hover:text-white transition-colors text-zinc-600" />
            <Twitter className="w-5 h-5 cursor-pointer hover:text-white transition-colors text-zinc-600" />
            <Facebook className="w-5 h-5 cursor-pointer hover:text-white transition-colors text-zinc-600" />
          </div>
        </div>

        <div className="space-y-8">
          <h4 className="text-[9px] font-heading tracking-[0.4em] text-zinc-400 font-black">NAVIGATION</h4>
          <ul className="space-y-4 text-[10px] font-light tracking-[0.2em] uppercase">
            <li><a href="#" className="text-zinc-500 hover:text-white transition-colors">SHOP ALL</a></li>
            <li><a href="#" className="text-zinc-500 hover:text-white transition-colors">COLLECTIONS</a></li>
            <li><a href="#" className="text-zinc-500 hover:text-white transition-colors">ARCHIVE</a></li>
            <li><a href="#" className="text-zinc-500 hover:text-white transition-colors">ABOUT</a></li>
          </ul>
        </div>

        <div className="space-y-8">
          <h4 className="text-[9px] font-heading tracking-[0.4em] text-zinc-400 font-black">NEWSLETTER</h4>
          <div className="relative group">
            <input 
              type="email" 
              placeholder="YOUR EMAIL"
              className="w-full bg-transparent border-b border-white/10 py-3 text-[10px] tracking-[0.2em] focus:outline-none focus:border-white transition-colors"
            />
            <button className="absolute right-0 bottom-3 text-[9px] font-heading text-white hover:text-zinc-400 transition-colors tracking-[0.2em]">
              JOIN
            </button>
          </div>
        </div>
      </div>
      
      <div className="max-w-7xl mx-auto mt-32 flex flex-col md:flex-row justify-between items-center gap-8 border-t border-white/5 pt-16">
        <p className="text-[9px] text-zinc-700 tracking-[0.5em] font-heading">&copy; 2025 LES APACHE WORLDWIDE</p>
        <div className="flex gap-12 text-[9px] text-zinc-700 tracking-[0.4em] uppercase">
          <a href="#" className="hover:text-white transition-colors">PRIVACY</a>
          <a href="#" className="hover:text-white transition-colors">TERMS</a>
          <a href="#" className="hover:text-white transition-colors">SHIPPING</a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
