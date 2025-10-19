'use client';

import React from 'react';
import Image from 'next/image';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

const AboutPage = () => {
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
              {/* Title - Single Line, Left Aligned */}
              <h1 
                className="text-[40px] font-bold text-white mb-8 opacity-0 animate-fade-in-up text-left"
                style={{ fontFamily: 'var(--font-ibm-plex-mono)', animationDelay: '0.2s' }}
              >
                <span className="text-red-500 animate-glow">ABOUT</span> <span className="text-white">ADVAITA LABS</span>
              </h1>

              {/* Decorative Line - Left Aligned */}
              <div className="w-32 h-px bg-gradient-to-r from-red-500 to-transparent mb-12 opacity-0 animate-fade-in-up" style={{ animationDelay: '0.4s' }}></div>
            </div>
          </div>
        </section>

        {/* Content Section */}
        <section className="relative py-12 bg-black">
          <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-4xl mx-auto space-y-12">
              
              {/* First Paragraph */}
              <div className="opacity-0 animate-fade-in-up" style={{ animationDelay: '0.6s' }}>
                <p 
                  className="text-white text-[18px] leading-relaxed mb-8"
                  style={{ fontFamily: 'var(--font-ibm-plex-mono)' }}
                >
                  Advaita Labs are co-founded by Akasha & Jialin Li in Singapore, in 2020.
                  <br />We have been focusing on the research of the trust-minimization over communication networks.
                </p>
              </div>

              {/* Second Paragraph */}
              <div className="opacity-0 animate-fade-in-up" style={{ animationDelay: '0.8s' }}>
                <p 
                  className="text-white text-[18px] leading-relaxed mb-8"
                  style={{ fontFamily: 'var(--font-ibm-plex-mono)' }}
                >
                  Our goal is to research, create and build public protocols which could balance the frequency and consistency of conflicting problems lying in current communication systems.
                  <br />To solve this communication problem between nodes, we are enduring open research on logic-clock, BFT, and other topics of distributed systems.
                </p>
              </div>

              {/* Third Paragraph */}
              <div className="opacity-0 animate-fade-in-up" style={{ animationDelay: '1.0s' }}>
                <p 
                  className="text-white text-[18px] leading-relaxed mb-8"
                  style={{ fontFamily: 'var(--font-ibm-plex-mono)' }}
                >
                  We are researching and creating the next public protocol of communication network. We seek some weak consensus with strong locality and build the bridge between individuals, not only things. We are aiming for the topnotch research lab in the next 20 years.
                </p>
              </div>

              {/* Fourth Paragraph */}
              <div className="opacity-0 animate-fade-in-up" style={{ animationDelay: '1.2s' }}>
                <p 
                  className="text-white text-[18px] leading-relaxed mb-8"
                  style={{ fontFamily: 'var(--font-ibm-plex-mono)' }}
                >
                  Now we have one key research topic going on right now, it is how to solve the consensus in a byzantine environment of a distributed network.
                </p>
              </div>

              {/* Call to Action */}
              {/* <div className="pt-8 opacity-0 animate-fade-in-up" style={{ animationDelay: '1.4s' }}>
                <div className="border-t border-gray-800 pt-8">
                  <div className="text-center">
                    <h3 
                      className="text-[24px] font-bold text-white mb-4"
                      style={{ fontFamily: 'var(--font-ibm-plex-mono)' }}
                    >
                      Ready to Learn More?
                    </h3>
                    <div className="flex flex-col sm:flex-row gap-4 justify-center">
                      <button className="border border-red-500 text-red-500 hover:bg-red-500 hover:text-black px-8 py-3 text-lg font-medium transition-all duration-300 rounded-lg hover-lift hover-glow">
                        View Research Focus
                      </button>
                      <button className="border border-white text-white hover:bg-white hover:text-black px-8 py-3 text-lg font-medium transition-all duration-300 rounded-lg hover-lift">
                        Contact Us
                      </button>
                    </div>
                  </div>
                </div>
              </div> */}

            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default AboutPage;
