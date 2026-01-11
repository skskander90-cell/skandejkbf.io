
import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import ProductSection from './components/ProductSection';
import AIStylist from './components/AIStylist';
import Footer from './components/Footer';
import SplashScreen from './components/SplashScreen';

const App: React.FC = () => {
  const [scrollY, setScrollY] = useState(0);
  const [hasEntered, setHasEntered] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="relative min-h-screen bg-black overflow-x-hidden selection:bg-white selection:text-black">
      {!hasEntered ? (
        <SplashScreen onEnter={() => setHasEntered(true)} />
      ) : (
        <div className="animate-fadeIn">
          {/* Background Layer - Industrial texture */}
          <div className="fixed inset-0 z-[-1] overflow-hidden">
            <div 
              className="absolute inset-0 bg-cover bg-center transition-transform duration-1000 ease-out grayscale"
              style={{ 
                backgroundImage: "url('https://images.unsplash.com/photo-1550684848-fac1c5b4e853?auto=format&fit=crop&q=80&w=1920')",
                transform: `scale(${1 + scrollY * 0.0003})`,
                filter: 'brightness(0.2) contrast(1.5)'
              }}
            />
            <div className="absolute inset-0 bg-gradient-to-b from-black via-transparent to-black" />
          </div>

          <Navbar />
          
          <main className="relative z-10">
            <Hero />
            <div className="bg-black/40 backdrop-blur-sm">
              <ProductSection />
            </div>
          </main>

          <AIStylist />
          <Footer />
        </div>
      )}
    </div>
  );
};

export default App;
