'use client';

import React from 'react';
import Threads from './Threads';

const WhatWeBuildSection = () => {
  return (
    <section id="what-we-build" className="relative py-12 sm:py-16 lg:py-20 bg-black flex items-center overflow-hidden">
      {/* Single Threads Effect */}
      <div className="absolute inset-0">
        <Threads
          color={[0.8, 0.2, 0.2]} 
          amplitude={1.5}
          distance={0}
          enableMouseInteraction={true}
        />
      </div>
      
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center max-w-4xl mx-auto">
          {/* Title */}
          <h2 
            className="text-[28px] sm:text-[32px] lg:text-[40px] font-bold text-white mb-6 opacity-0 animate-fade-in-up"
            style={{ fontFamily: 'var(--font-ibm-plex-mono)', animationDelay: '0.2s' }}
          >
            What We&apos;re Building
          </h2>
          
          {/* Description */}
          <p 
            className="text-[16px] sm:text-[18px] text-white leading-relaxed mb-10 sm:mb-12 px-4 sm:px-0 opacity-0 animate-fade-in-up"
            style={{ fontFamily: 'var(--font-ibm-plex-mono)', animationDelay: '0.4s' }}
          >
            Advaita Labs is building AI4Science OS, a decentralized platform that uses causal graphs and Proof of Causal Work to enable transparent, incentivized, and collaborative scientific AI.
          </p>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center opacity-0 animate-fade-in-up" style={{ animationDelay: '0.6s' }}>
            <button 
              className="border border-red-500 text-red-500 hover:bg-red-500 hover:text-black px-6 sm:px-8 py-3 text-base sm:text-lg font-medium transition-all duration-300 rounded-lg hover-lift hover-glow"
              style={{ fontFamily: 'var(--font-ibm-plex-mono)' }}
              onClick={() => window.open('https://docsend.com/view/x9p3pf9vkseknvt9', '_blank')}
            >
              Technical Whitepaper
            </button>
            {/* <button 
              className="border border-white text-white hover:bg-white hover:text-black px-6 sm:px-8 py-3 text-base sm:text-lg font-medium transition-all duration-300 rounded-lg hover-lift"
              style={{ fontFamily: 'var(--font-ibm-plex-mono)' }}
            >
              Technical Whitepaper
            </button> */}
          </div>
        </div>
      </div>
    </section>
  );
};

export default WhatWeBuildSection;
