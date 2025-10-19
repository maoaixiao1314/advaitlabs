'use client';

import React from 'react';
import Image from 'next/image';

const Footer = () => {
  return (
    <footer id="contact" className="bg-black border-t border-gray-800">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Upper Section - Three Columns */}
        <div className="py-12 sm:py-16">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 sm:gap-12 lg:gap-16">
            {/* Left Column - Advaita Labs Information */}
            <div className="space-y-4 opacity-0 animate-fade-in-left" style={{ animationDelay: '0.2s' }}>
              {/* Logo and Brand */}
              <div className="flex items-center gap-3">
                <div className="p-2 rounded-sm hover-scale transition-transform duration-300">
                  <Image
                    src="/logo.png"
                    alt="Advaita Labs Logo"
                    width={32}
                    height={32}
                    className="w-8 h-8 object-contain"
                  />
                </div>
                <span 
                  className="text-red-500 font-bold italic text-[18px]"
                  style={{ fontFamily: 'var(--font-ibm-plex-mono)' }}
                >
                  Advaita Labs
                </span>
              </div>
              
              {/* Description */}
              <p 
                className="text-white leading-relaxed text-[14px]"
                style={{ fontFamily: 'var(--font-ibm-plex-mono)' }}
              >
                Building decentralized AI for open<br />
                intelligent science through causal<br />
                reasoning and verifiable provenance.
              </p>

              {/* Social Media Links */}
              <div className="flex items-center gap-4">
                <a
                  href="https://twitter.com/advaita_labs"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2 rounded-lg bg-gray-800/50 hover:bg-red-500/20 border border-gray-700 hover:border-red-500/30 transition-all duration-300 hover-scale"
                >
                  <svg className="w-5 h-5 text-gray-400 hover:text-red-500 transition-colors duration-300" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
                  </svg>
                </a>
                <a
                  href="mailto:contact@advaita-labs.com"
                  className="p-2 rounded-lg bg-gray-800/50 hover:bg-red-500/20 border border-gray-700 hover:border-red-500/30 transition-all duration-300 hover-scale"
                >
                  <svg className="w-5 h-5 text-gray-400 hover:text-red-500 transition-colors duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 4.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                </a>
              </div>
            </div>

            {/* Middle Column - Platform Links */}
            <div className="space-y-4 opacity-0 animate-fade-in-up" style={{ animationDelay: '0.3s' }}>
              <h3 
                className="text-red-500 font-bold italic text-[18px]"
                style={{ fontFamily: 'var(--font-ibm-plex-mono)' }}
              >
                Platform
              </h3>
              <ul className="space-y-3">
                {['HETU', 'SANATA', 'CHRONO'].map((link) => (
                  <li key={link}>
                    <a
                      href={link === 'HETU' ? 'https://hetu.org/' : link === 'SANATA' ? 'https://github.com/sanata-project' : 'https://arxiv.org/pdf/2310.08373.pdf'}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-white hover:text-red-500 transition-colors duration-200 hover-lift text-[14px]"
                      style={{ fontFamily: 'var(--font-ibm-plex-mono)' }}
                    >
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Right Column - Company Links */}
            <div className="space-y-4 opacity-0 animate-fade-in-right" style={{ animationDelay: '0.4s' }}>
              <h3 
                className="text-red-500 font-bold italic text-[18px]"
                style={{ fontFamily: 'var(--font-ibm-plex-mono)' }}
              >
                Company
              </h3>
              <ul className="space-y-3">
                {['About', 'Research', 'Contact'].map((link) => (
                  <li key={link}>
                    <a
                      href={link === 'About' ? '/about' : link === 'Research' ? '/research' : 'mailto:contact@advaita-labs.com'}
                      className="text-white hover:text-red-500 transition-colors duration-200 hover-lift text-[14px]"
                      style={{ fontFamily: 'var(--font-ibm-plex-mono)' }}
                    >
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Lower Section - Bottom Bar */}
        <div className="border-t border-gray-800 py-8">
          <div className="flex flex-col sm:flex-row justify-between items-center gap-4 opacity-0 animate-fade-in-up" style={{ animationDelay: '0.6s' }}>
            {/* Left side - Copyright */}
            <div className="text-white">
              <p 
                className="text-[14px]"
                style={{ fontFamily: 'var(--font-geist-sans)' }}
              >
                © 2024 Advaita Labs. All rights reserved.
              </p>
            </div>

            {/* Right side - Policy Links */}
            <div className="flex items-center gap-6">
              <a
                href="#privacy-policy"
                className="text-white hover:text-gray-300 transition-colors duration-200 hover-lift text-[14px]"
                style={{ fontFamily: 'var(--font-geist-sans)' }}
              >
                Privacy Policy
              </a>
              <a
                href="#terms-of-service"
                className="text-white hover:text-gray-300 transition-colors duration-200 hover-lift text-[14px]"
                style={{ fontFamily: 'var(--font-geist-sans)' }}
              >
                Terms of Service
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;