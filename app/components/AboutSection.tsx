'use client';

import React from 'react';
import Threads from './Threads';

const AboutSection = () => {
  return (
    <section id="about" className="relative py-12 sm:py-16 lg:py-20 bg-black flex items-center overflow-hidden">
      {/* Background Threads Effect */}
      <div className="absolute inset-0">
        <Threads
          color={[0.8, 0.2, 0.2]} // 深红色
          amplitude={2}
          distance={0.25}
          enableMouseInteraction={true}
        />
      </div>
      
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center max-w-4xl mx-auto">
          {/* Title */}
          <h2 
            className="text-[24px] sm:text-[28px] lg:text-[32px] font-bold text-white mb-6 sm:mb-8 opacity-0 animate-fade-in-up"
            style={{ fontFamily: 'var(--font-ibm-plex-mono)', animationDelay: '0.2s' }}
          >
            What Is Advaita Labs
          </h2>
          
          {/* Description */}
          <p 
            className="text-[14px] sm:text-[16px] text-white leading-relaxed px-2 sm:px-0 opacity-0 animate-fade-in-up"
            style={{ fontFamily: 'var(--font-ibm-plex-mono)', animationDelay: '0.4s' }}
          >
            Advaita Labs is building AI4Sci OS, a decentralized AI operating system for science. 
            By embedding causal reasoning, verifiable provenance, and programmable incentives at the infrastructure layer, 
            we enable AI agents, researchers, and data contributors to collaborate trustlessly and receive rewards aligned 
            with real scientific impact. Our mission is to create a transparent, auditable, and composable foundation 
            for open, intelligent science.
          </p>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
