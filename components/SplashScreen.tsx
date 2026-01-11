
import React, { useState, useEffect } from 'react';

interface Props {
  onEnter: () => void;
}

const SplashScreen: React.FC<Props> = ({ onEnter }) => {
  const [isVisible, setIsVisible] = useState(false);
  // On sort du dossier /components pour trouver l'image à la racine
  const [logoSrc, setLogoSrc] = useState("../3dgifmaker53058.gif");

  useEffect(() => {
    setIsVisible(true);
  }, []);

  return (
    <div 
      className="fixed inset-0 z-[100] bg-black flex flex-col items-center justify-center cursor-pointer"
      onClick={onEnter}
    >
      <div className={`flex flex-col items-center transition-all duration-[2500ms] ease-out ${isVisible ? 'opacity-100 scale-100' : 'opacity-0 scale-95'}`}>
        <img 
          src={logoSrc} 
          alt="APACHE"
          className="w-64 h-64 md:w-[450px] md:h-[450px] object-contain"
          style={{ 
            mixBlendMode: 'screen',
            filter: 'contrast(1.3) brightness(1.2)'
          }}
          onError={() => {
            console.error("Logo non trouvé dans le splash");
            if (logoSrc.startsWith("../")) setLogoSrc("./3dgifmaker53058.gif");
          }}
        />
        
        <div className="mt-12 flex flex-col items-center gap-6">
          <p className="text-white text-[12px] tracking-[1.5em] font-bold uppercase animate-pulse">
            CLIQUEZ POUR ENTRER
          </p>
          <div className="h-[1px] w-24 bg-white/10" />
          <p className="text-white/20 text-[8px] tracking-[1em] uppercase">
            ARCHIVE SYSTEM v1.0
          </p>
        </div>
      </div>
    </div>
  );
};

export default SplashScreen;
