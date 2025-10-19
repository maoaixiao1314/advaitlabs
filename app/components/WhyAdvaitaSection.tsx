'use client';

import React from 'react';

const WhyAdvaitaSection = () => {
  const blocks = [
    {
      title: "Composability Across Science & AI",
      description: "We break down silos by enabling modular, cross-domain collaboration-making scientific AI interoperable by design.",
    },
    {
      title: "Verifiable Contributions",
      description: "Every dataset, model, and insight is traceable through causal links ensuring trust, auditability, and reproducibility.",
    },
    {
      title: "Aligned Incentives",
      description: "Contributors earn programmable rewards based on real, measurable impact-creating a sustainable economy for open science.",
    },
    {
      title: "Infrastructure for Trustless Collaboration",
      description: "Our architecture embeds causality and logic at the core-enabling decentralized agents to coordinate transparently and securely.",
    },
  ];

  return (
    <section id="why-us" className="relative py-12 sm:py-16 lg:py-20 bg-black flex items-center overflow-hidden">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Main Title */}
        <h2
          className="text-[28px] sm:text-[32px] lg:text-[40px] font-bold text-white text-center mb-6 opacity-0 animate-fade-in-up"
          style={{ fontFamily: 'var(--font-ibm-plex-mono)', animationDelay: '0.2s' }}
        >
          Why Advaita Labs
        </h2>

        {/* Main Description */}
        <p
          className="text-[16px] sm:text-[18px] text-white text-center leading-relaxed max-w-3xl mx-auto mb-12 sm:mb-16 px-4 sm:px-0 opacity-0 animate-fade-in-up"
          style={{ fontFamily: 'var(--font-ibm-plex-mono)', animationDelay: '0.4s' }}
        >
          Our unique approach to decentralized scientific AI creates unprecedented opportunities for collaboration and innovation.
        </p>

        {/* Four Content Blocks */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
          {blocks.map((block, index) => (
            <div
              key={index}
              className="group relative border border-white/30 p-6 sm:p-8 rounded-xl flex flex-col items-start text-left opacity-0 animate-fade-in-up hover-lift transition-all duration-500 bg-black/50 backdrop-blur-sm hover:border-red-500/30 hover:bg-red-500/5"
              style={{ animationDelay: `${0.6 + index * 0.1}s` }}
            >
              {/* Content */}
              <div className="relative z-10 w-full flex flex-col h-full">
                {/* Fixed Height Title Container */}
                <div className="h-16 sm:h-16 flex items-start mb-4 sm:mb-6">
                  <h3
                    className="text-[16px] sm:text-[18px] font-bold text-red-500 leading-tight"
                    style={{ fontFamily: 'var(--font-ibm-plex-mono)' }}
                  >
                    {block.title}
                  </h3>
                </div>
                
                {/* Description */}
                <p
                  className="text-[14px] sm:text-[15px] text-white/90 leading-relaxed flex-grow"
                  style={{ fontFamily: 'var(--font-ibm-plex-mono)' }}
                >
                  {block.description}
                </p>
                
                {/* Bottom Accent Line */}
                <div className="mt-4 sm:mt-6 w-full h-px bg-gradient-to-r from-transparent via-red-500/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              </div>
              
              {/* Corner Accent */}
              <div className="absolute top-4 right-4 w-2 h-2 bg-red-500/20 rounded-full opacity-0 group-hover:opacity-100 transition-all duration-500 group-hover:scale-150"></div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhyAdvaitaSection;
