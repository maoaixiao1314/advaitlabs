'use client';

import React from 'react';
import Image from 'next/image';
import Navbar from '../../components/Navbar';
import Footer from '../../components/Footer';

const ManifestoPage = () => {
  return (
    <div className="bg-black min-h-screen">
      <Navbar />
      
      {/* Main Content */}
      <main className="pt-16">
        {/* Hero Section */}
        <section className="relative py-20 bg-black flex items-center overflow-hidden">
          {/* Background Image */}
          <div className="absolute inset-0 opacity-40">
            <Image 
              src="/bg.png" 
              alt="Background" 
              fill
              className="object-cover"
              style={{ filter: 'blur(0.5px)' }}
              priority
            />
          </div>
          
          <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <div className="max-w-4xl mx-auto">
              {/* Title - Left Aligned */}
              <h1 
                className="text-[40px] font-bold text-white mb-8 opacity-0 animate-fade-in-up text-left border-b border-dotted border-white pb-4"
                style={{ fontFamily: 'var(--font-ibm-plex-mono)', animationDelay: '0.2s' }}
              >
                INSIGHTS
              </h1>

              {/* Article Title */}
              <div className="text-center text-white w-full mb-10 sm:mb-20 opacity-0 animate-fade-in-up" style={{ animationDelay: '0.4s' }}>
                <h2 className="text-lg sm:text-3xl font-bold mb-4 sm:mb-8" style={{ fontFamily: 'var(--font-ibm-plex-mono)' }}>
                  Manifesto 0.1
                </h2>
                <p className="text-sm" style={{ fontFamily: 'var(--font-ibm-plex-mono)' }}>1 Sep 2023</p>
              </div>
            </div>
          </div>
        </section>

        {/* Content Section */}
        <section className="relative py近12 bg-black">
          <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-4xl mx-auto space-y-8">
              
              {/* Paragraph 1 */}
              <div className="opacity-0 animate-fade-in-up" style={{ animationDelay: '0.6s' }}>
                <p 
                  className="text-white text-xl leading-relaxed"
                  style={{ fontFamily: 'var(--font-ibm-plex-mono)' }}
                >
                  We are contributors, curious about the concept of casualties and relations. Walking along the path inspired by advaita states of mind, we seek to explore a route that, though digital, draws us closer to the genuine principles of existence. We aim to contribute to public protocols in a manner that is more original, unifying, public, communal, and open.
                </p>
              </div>

              {/* Paragraph 2 */}
              <div className="opacity-0 animate-fade-in-up" style={{ animationDelay: '0.8s' }}>
                <p 
                  className="text-white text-xl leading-relaxed"
                  style={{ fontFamily: 'var(--font-ibm-plex-mono)' }}
                >
                  Our path is pioneered by cypherpunks and Satoshi Nakamoto, offering a simplicity to optimize our previous trust model. It embodies a principle of &quot;trust through trust-minimization.&quot; We aim to break free from past research paradigms and explore the methodology of open science. The undisclosed casualties bring us closer to the essence of order itself.
                </p>
              </div>

              {/* Paragraph 3 */}
              <div className="opacity-0 animate-fade-in-up" style={{ animationDelay: '1.0s' }}>
                <p 
                  className="text-white text-xl leading-relaxed"
                  style={{ fontFamily: 'var(--font-ibm-plex-mono)' }}
                >
                  We write protocols to continuously break and establish rules. And rules constitute the system. Searching for simple laws and infinite games. We eagerly anticipate constructive feedback at diverse levels, and look forward to these feedback loops entangling with open-source systems, giving rise to a more flexible communication system.
                </p>
              </div>

              {/* Paragraph 4 */}
              <div className="opacity-0 animate-fade-in-up" style={{ animationDelay: '1.2s' }}>
                <p 
                  className="text-white text-xl leading-relaxed"
                  style={{ fontFamily: 'var(--font-ibm-plex-mono)' }}
                >
                  We embark on this journey from Day 0, contemplating from a blank canvas. This is our initial state of mind- just an empty point. We aim to make the flow between nodes more natural, thereby stimulating the emergence of more dimensions of freedom of the system. In the world we see, each point comes to being more harmonious and complete.
                </p>
              </div>

            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default ManifestoPage;
