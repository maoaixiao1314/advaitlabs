'use client';

import React from 'react';
import Image from 'next/image';

const HeroSection = () => {
  return (
    <section id="hero" className="relative min-h-screen bg-black flex items-center overflow-hidden">

      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center">
          {/* Left side - Text content */}
          <div className="space-y-6 lg:space-y-8">
            <div className="space-y-4 opacity-0 animate-fade-in-left" style={{ animationDelay: '0.2s' }}>
              <h1 className="text-[32px] sm:text-[36px] lg:text-[40px] font-bold leading-tight" style={{ fontFamily: 'var(--font-ibm-plex-mono)' }}>
                <span className="text-red-500 animate-glow">Causal Intelligence</span>
                <br />
                <span className="text-white">For Open Science</span>
              </h1>
            </div>
            
            <p className="text-[14px] sm:text-[16px] text-gray-300 leading-relaxed max-w-2xl opacity-0 animate-fade-in-left" style={{ fontFamily: 'var(--font-ibm-plex-mono)', animationDelay: '0.4s' }}>
              Advaita Labs is building decentralized AI for science-causally grounded, 
              verifiably auditable, and natively incentivized through Proof of Causal Work.
            </p>

            {/* <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 opacity-0 animate-fade-in-up" style={{ animationDelay: '0.6s' }}>
              <button className="border border-red-500 text-red-500 hover:bg-red-500 hover:text-black px-6 sm:px-8 py-3 text-base sm:text-lg font-medium transition-all duration-300 hover-lift hover-glow rounded-lg">
                Learn More
              </button>
              <button className="border border-white text-white hover:bg-white hover:text-black px-6 sm:px-8 py-3 text-base sm:text-lg font-medium transition-all duration-300 hover-lift rounded-lg">
                View Documentation
              </button>
            </div> */}
          </div>

          {/* Right side - Cube Image */}
          <div className="relative flex justify-center items-center mt-8 lg:mt-0 opacity-0 animate-fade-in-right" style={{ animationDelay: '0.8s' }}>
            {/* Background particles for image area */}
            <div className="absolute inset-0 overflow-hidden rounded-lg max-w-md lg:max-w-none">
              {[...Array(30)].map((_, i) => {
                // Use fixed positions to avoid hydration mismatch
                const positions = [
                  { left: 10, top: 20, delay: 0.5, duration: 2 },
                  { left: 80, top: 15, delay: 1.2, duration: 3 },
                  { left: 30, top: 60, delay: 0.8, duration: 2.5 },
                  { left: 70, top: 40, delay: 1.5, duration: 2.8 },
                  { left: 20, top: 80, delay: 0.3, duration: 3.2 },
                  { left: 90, top: 70, delay: 1.8, duration: 2.2 },
                  { left: 50, top: 10, delay: 0.7, duration: 2.7 },
                  { left: 15, top: 45, delay: 1.1, duration: 3.5 },
                  { left: 85, top: 25, delay: 0.9, duration: 2.3 },
                  { left: 40, top: 85, delay: 1.4, duration: 2.9 },
                  { left: 75, top: 55, delay: 0.6, duration: 3.1 },
                  { left: 25, top: 35, delay: 1.7, duration: 2.4 },
                  { left: 60, top: 75, delay: 1.0, duration: 2.6 },
                  { left: 35, top: 25, delay: 1.3, duration: 3.3 },
                  { left: 95, top: 85, delay: 0.4, duration: 2.8 },
                  { left: 5, top: 65, delay: 1.6, duration: 2.1 },
                  { left: 55, top: 45, delay: 0.8, duration: 3.4 },
                  { left: 45, top: 5, delay: 1.2, duration: 2.7 },
                  { left: 65, top: 30, delay: 1.5, duration: 2.9 },
                  { left: 80, top: 90, delay: 0.7, duration: 3.2 },
                  { left: 12, top: 50, delay: 1.1, duration: 2.5 },
                  { left: 88, top: 35, delay: 1.8, duration: 2.3 },
                  { left: 38, top: 70, delay: 0.9, duration: 3.0 },
                  { left: 72, top: 15, delay: 1.4, duration: 2.8 },
                  { left: 18, top: 90, delay: 1.0, duration: 2.6 },
                  { left: 92, top: 60, delay: 1.3, duration: 3.1 },
                  { left: 48, top: 20, delay: 0.6, duration: 2.4 },
                  { left: 22, top: 80, delay: 1.7, duration: 2.9 },
                  { left: 68, top: 40, delay: 1.2, duration: 3.3 },
                  { left: 82, top: 75, delay: 0.8, duration: 2.7 }
                ];
                const pos = positions[i % positions.length];
                return (
                  <div
                    key={i}
                    className="absolute w-1 h-1 bg-orange-500 rounded-full animate-pulse"
                    style={{
                      left: `${pos.left}%`,
                      top: `${pos.top}%`,
                      animationDelay: `${pos.delay}s`,
                      animationDuration: `${pos.duration}s`,
                    }}
                  />
                );
              })}
            </div>
            
            {/* Cube Image */}
            <div className="relative w-[500px] h-[500px] hover-scale transition-transform duration-500">
              <Image
                src="/cube.png"
                alt="3D Cube"
                width={500}
                height={500}
                className="w-full h-full object-contain"
                style={{ 
                  filter: 'drop-shadow(0 0 30px rgba(255,255,255,0.4))',
                  animation: 'pulse 3s ease-in-out infinite'
                }}
                priority
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
