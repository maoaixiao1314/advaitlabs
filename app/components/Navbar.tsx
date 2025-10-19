'use client';

import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { useRouter, usePathname } from 'next/navigation';

const Navbar = () => {
  const [activeSection, setActiveSection] = useState('about');
  const router = useRouter();
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => {
      const sections = ['hero', 'about', 'why-us', 'what-we-build', 'contact'];
      const scrollPosition = window.scrollY + 100; // Offset for navbar height

      for (let i = sections.length - 1; i >= 0; i--) {
        const section = document.getElementById(sections[i]);
        if (section && section.offsetTop <= scrollPosition) {
          setActiveSection(sections[i]);
          break;
        }
      }
    };

    const handleHashNavigation = () => {
      const hash = window.location.hash.substring(1);
      if (hash && pathname === '/') {
        setTimeout(() => {
          const element = document.getElementById(hash);
          if (element) {
            element.scrollIntoView({ behavior: 'smooth' });
          }
        }, 100);
      }
    };

    window.addEventListener('scroll', handleScroll);
    handleScroll(); // Call once to set initial state
    handleHashNavigation(); // Handle hash navigation on page load

    return () => window.removeEventListener('scroll', handleScroll);
  }, [pathname]);

  const scrollToSection = (sectionId: string) => {
    // If we're not on the home page, navigate to home page first
    if (pathname !== '/') {
      router.push(`/#${sectionId}`);
      return;
    }
    
    // If we're on the home page, scroll to the section
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-black/80 backdrop-blur-sm border-b border-gray-800">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div className="flex-shrink-0">
            <Link href="/" className="block">
              <div className="p-2 rounded-sm hover-scale transition-transform duration-300 cursor-pointer">
                <Image
                  src="/logo.png"
                  alt="Advaita Labs Logo"
                  width={32}
                  height={32}
                  className="w-8 h-8 object-contain"
                  priority
                />
              </div>
            </Link>
          </div>

          {/* Navigation Links */}
          <div className="hidden md:block">
            <div className="ml-10 flex items-baseline space-x-8">
              <Link
                href="/about"
                className={`px-3 py-2 text-[14px] font-bold italic transition-colors duration-200 ${
                  activeSection === 'about' || activeSection === 'hero'
                    ? 'text-red-500 hover:text-red-400'
                    : 'text-white hover:text-gray-300'
                }`}
                style={{ fontFamily: 'var(--font-ibm-plex-mono)' }}
              >
                About
              </Link>
              <button
                onClick={() => scrollToSection('why-us')}
                className={`px-3 py-2 text-[14px] font-bold italic transition-colors duration-200 ${
                  activeSection === 'why-us'
                    ? 'text-red-500 hover:text-red-400'
                    : 'text-white hover:text-gray-300'
                }`}
                style={{ fontFamily: 'var(--font-ibm-plex-mono)' }}
              >
                Why Us
              </button>
              <button
                onClick={() => scrollToSection('what-we-build')}
                className={`px-3 py-2 text-[14px] font-bold italic transition-colors duration-200 ${
                  activeSection === 'what-we-build'
                    ? 'text-red-500 hover:text-red-400'
                    : 'text-white hover:text-gray-300'
                }`}
                style={{ fontFamily: 'var(--font-ibm-plex-mono)' }}
              >
                What We Build
              </button>
              <a
                href="mailto:contact@advaita-labs.com"
                className={`border px-4 py-2 text-[14px] font-bold italic transition-all duration-200 ${
                  activeSection === 'contact'
                    ? 'border-red-500 text-red-500 hover:bg-red-500 hover:text-black'
                    : 'border-white text-white hover:bg-white hover:text-black'
                }`}
                style={{ fontFamily: 'var(--font-ibm-plex-mono)' }}
              >
                Contact
              </a>
            </div>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden">
            <button
              type="button"
              className="text-white hover:text-gray-300 focus:outline-none focus:text-gray-300"
            >
              <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
