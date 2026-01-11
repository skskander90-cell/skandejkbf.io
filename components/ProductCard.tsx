
import React, { useState } from 'react';
import { Product } from '../types';
import { ShoppingCart, ArrowUpRight } from 'lucide-react';

interface Props {
  product: Product;
}

const ProductCard: React.FC<Props> = ({ product }) => {
  const [isHovered, setIsHovered] = useState(false);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    setMousePos({ x, y });
  };

  return (
    <div 
      className="group relative flex flex-col gap-8 perspective-2000"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => {
        setIsHovered(false);
        setMousePos({ x: 0, y: 0 });
      }}
      onMouseMove={handleMouseMove}
    >
      <div 
        className="relative aspect-[3/4] overflow-hidden bg-zinc-950 transition-all duration-1000 ease-[cubic-bezier(0.16,1,0.3,1)] metal-panel"
        style={{ 
          transform: isHovered 
            ? `rotateY(${mousePos.x * 20}deg) rotateX(${-mousePos.y * 20}deg) translateY(-15px) scale(1.02)` 
            : 'rotateY(0) rotateX(0) translateY(0) scale(1)',
          transformStyle: 'preserve-3d'
        }}
      >
        <img 
          src={product.image} 
          alt={product.name}
          className="w-full h-full object-cover transition-all duration-[1.5s] group-hover:scale-110 opacity-30 group-hover:opacity-100 grayscale group-hover:grayscale-0 brightness-75 group-hover:brightness-100"
        />
        
        {/* Anisotropic reflection overlay */}
        <div 
          className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-1000 pointer-events-none"
          style={{
            background: `linear-gradient(${45 + mousePos.x * 50}deg, transparent 0%, rgba(255,255,255,0.1) 45%, rgba(255,255,255,0.2) 50%, rgba(255,255,255,0.1) 55%, transparent 100%)`
          }}
        />

        {/* High-End Information Overlay */}
        <div className="absolute bottom-0 left-0 right-0 p-8 translate-y-full group-hover:translate-y-0 transition-transform duration-700 bg-gradient-to-t from-black to-transparent">
          <p className="text-[9px] font-heading tracking-[0.4em] text-white/50 mb-2 uppercase">{product.description}</p>
        </div>

        {/* Status Label */}
        <div className="absolute top-8 left-8 flex items-center gap-3">
          <div className="w-1.5 h-1.5 bg-white rounded-full shadow-[0_0_10px_rgba(255,255,255,1)]" />
          <span className="text-[8px] font-heading tracking-[0.5em] text-white/80 uppercase font-black">
            LMTD_EDITION
          </span>
        </div>
      </div>

      <div className="flex flex-col gap-4 px-2">
        <div className="flex justify-between items-start">
          <div className="flex flex-col gap-2">
            <h4 className="text-[8px] font-heading tracking-[0.6em] text-zinc-600 uppercase font-black">{product.category} // ARCHIVE</h4>
            <h3 className="text-[13px] font-bold tracking-[0.3em] group-hover:text-white transition-colors uppercase text-zinc-300">{product.name}</h3>
          </div>
          <p className="text-[16px] font-heading font-black chrome-text-ultra">${product.price}</p>
        </div>
      </div>
      
      {/* Luxury Action Button */}
      <button className="w-full py-6 border border-white/5 text-[10px] font-heading tracking-[1em] opacity-0 group-hover:opacity-100 translate-y-6 group-hover:translate-y-0 transition-all duration-1000 bg-white/[0.03] hover:bg-white hover:text-black font-black flex items-center justify-center gap-4 group/btn">
        ADD TO ARCHIVE
        <ArrowUpRight className="w-4 h-4 group-hover/btn:translate-x-1 group-hover/btn:-translate-y-1 transition-transform" />
      </button>
    </div>
  );
};

export default ProductCard;
