
import React, { useState, useRef, useEffect } from 'react';

const Hero: React.FC = () => {
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const [brandName, setBrandName] = useState<string>("LES APACHE");
  // On sort du dossier /components pour trouver l'image à la racine
  const [logoSrc, setLogoSrc] = useState("../3dgifmaker53058.gif");
  const [isLoaded, setIsLoaded] = useState(false);

  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const savedName = localStorage.getItem('apache_brand_name');
    if (savedName) setBrandName(savedName);
  }, []);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ x: x * 25, y: -y * 25 });
  };

  return (
    <section className="min-h-screen flex flex-col items-center justify-center relative bg-black overflow-hidden pt-20">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_45%,rgba(255,255,255,0.08)_0%,transparent_70%)] pointer-events-none" />
      
      <div className="z-10 text-center flex flex-col items-center w-full px-6">
        <div 
          ref={containerRef}
          className="w-full max-w-[550px] aspect-square relative flex items-center justify-center cursor-none"
          style={{ perspective: '2000px' }} 
          onMouseMove={handleMouseMove}
          onMouseLeave={() => setTilt({ x: 0, y: 0 })}
        >
          <div 
            className="w-full h-full transition-transform duration-700 ease-out flex items-center justify-center"
            style={{ 
              transform: `rotateX(${tilt.y}deg) rotateY(${tilt.x}deg)`,
              transformStyle: 'preserve-3d'
            }}
          >
            <img 
              src={logoSrc} 
              alt="APACHE 3D" 
              className={`w-full h-full object-contain transition-opacity duration-1000 ${isLoaded ? 'opacity-100' : 'opacity-0'}`}
              style={{
                mixBlendMode: 'screen',
                filter: 'contrast(1.2) brightness(1.2) drop-shadow(0 0 40px rgba(255,255,255,0.15))',
              }}
              onLoad={() => setIsLoaded(true)}
              onError={() => {
                console.error("Image non trouvée à :", logoSrc);
                // Si l'image n'est pas trouvée, on essaie sans les deux points au cas où
                if (logoSrc.startsWith("../")) setLogoSrc("./3dgifmaker53058.gif");
              }}
            />
            {!isLoaded && (
              <div className="text-white/20 text-[10px] tracking-[2em] font-heading animate-pulse">
                CHARGEMENT_VISUEL...
              </div>
            )}
          </div>
        </div>

        <div className="mt-[-40px] relative">
          <h2 className="text-7xl md:text-[11rem] font-heading font-black chrome-text-ultra chrome-animate tracking-tighter leading-none uppercase select-none">
            {brandName}
          </h2>
        </div>
      </div>
    </section>
  );
};

export default Hero;
