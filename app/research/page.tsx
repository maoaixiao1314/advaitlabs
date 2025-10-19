'use client';

import React from 'react';
import Image from 'next/image';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

const ResearchPage = () => {
  return (
    <div className="bg-black min-h-screen">
      <Navbar />
      
      {/* Main Content */}
      <main className="pt-16">
        {/* Hero Section */}
        <section className="relative py-12 sm:py-16 lg:py-20 bg-black flex items-center overflow-hidden">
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
                className="text-[28px] sm:text-[32px] lg:text-[40px] font-bold text-white mb-6 sm:mb-8 opacity-0 animate-fade-in-up text-left"
                style={{ fontFamily: 'var(--font-ibm-plex-mono)', animationDelay: '0.2s' }}
              >
                <span className="text-red-500 animate-glow">RESEARCH</span> <span className="text-white">FOCUS</span>
              </h1>

              {/* Decorative Line - Left Aligned */}
              <div className="w-24 sm:w-32 h-px bg-gradient-to-r from-red-500 to-transparent mb-8 sm:mb-12 opacity-0 animate-fade-in-up" style={{ animationDelay: '0.4s' }}></div>
            </div>
          </div>
        </section>

        {/* Research Content Section */}
        <section className="relative py-8 sm:py-12 bg-black">
          <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-7xl mx-auto">
              
              {/* Section 1: Published Research Papers */}
              <div className="mb-16 sm:mb-20 lg:mb-24">
                {/* Section Header */}
                <div className="text-center mb-12 sm:mb-16 lg:mb-20 opacity-0 animate-fade-in-up" style={{ animationDelay: '0.6s' }}>
                  <div className="inline-block relative">
                    <h2 
                      className="text-[24px] sm:text-[28px] lg:text-[40px] font-bold text-white mb-4 sm:mb-6 relative z-10"
                      style={{ fontFamily: 'var(--font-ibm-plex-mono)' }}
                    >
                      Published Research
                    </h2>
                    <div className="absolute -bottom-2 left-1/2 transform -translate-x-1/2 w-16 sm:w-24 h-1 bg-gradient-to-r from-transparent via-red-500 to-transparent"></div>
                  </div>
                  <p 
                    className="text-[14px] sm:text-[16px] lg:text-[18px] text-gray-400 max-w-3xl mx-auto leading-relaxed px-4 sm:px-0"
                    style={{ fontFamily: 'var(--font-ibm-plex-mono)' }}
                  >
                    Our peer-reviewed publications and open-source projects in distributed systems, consensus protocols, and decentralized storage.
                  </p>
                </div>

                {/* Dynamic Grid Layout */}
                <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6 sm:gap-8 lg:gap-12">
                
                  {/* Paper 1: CHRONO - Featured Card */}
                  <div className="lg:col-span-2 xl:col-span-1 opacity-0 animate-fade-in-up" style={{ animationDelay: '0.8s' }}>
                    <a 
                      href="https://arxiv.org/pdf/2310.08373.pdf" 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="group relative block h-[320px] sm:h-[380px] bg-gradient-to-br from-gray-900/30 to-black/50 rounded-2xl border border-gray-800 hover:border-red-500/50 overflow-hidden transition-all duration-500 hover:scale-105"
                    >
                      {/* Background Pattern */}
                      <div className="absolute inset-0 opacity-20">
                        <div className="absolute top-4 right-4 w-32 h-32 bg-red-500/10 rounded-full blur-3xl"></div>
                        <div className="absolute bottom-4 left-4 w-24 h-24 bg-red-500/5 rounded-full blur-2xl"></div>
                      </div>

                      {/* Content */}
                      <div className="relative p-4 sm:p-6 h-full flex flex-col">
                        {/* Badge */}
                        <div className="mb-3 sm:mb-4">
                          <span className="inline-flex items-center gap-2 px-2 sm:px-3 py-1 bg-red-500/20 border border-red-500/30 rounded-full text-red-400 text-xs font-medium">
                            <div className="w-1.5 h-1.5 bg-red-500 rounded-full animate-pulse"></div>
                            <span className="hidden sm:inline">LATEST PUBLICATION</span>
                            <span className="sm:hidden">LATEST</span>
                          </span>
                        </div>

                        {/* Image Section */}
                        <div className="relative mb-3 sm:mb-4 h-24 sm:h-32 rounded-xl overflow-hidden">
                          <Image
                            src="/research-area-1.png"
                            alt="CHRONO Network Research"
                            fill
                            className="object-cover group-hover:scale-110 transition-transform duration-700"
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent"></div>
                          <div className="absolute bottom-3 left-3">
                            <span className="px-2 py-1 bg-white/20 backdrop-blur-sm rounded text-white text-xs font-medium">
                              Network
                            </span>
                          </div>
                        </div>

                        {/* Title */}
                        <h3 className="text-base sm:text-lg font-bold text-white mb-3 sm:mb-4 leading-tight group-hover:text-red-400 transition-colors duration-300 flex-grow">
                          CHRONO: A Peer-to-peer Network with Verifiable Causality
                        </h3>

                        {/* Action Button */}
                        <div className="mt-auto">
                          <div className="inline-flex items-center gap-2 text-red-500 font-medium text-xs sm:text-sm group-hover:gap-3 transition-all duration-300">
                            <span>Read Paper</span>
                            <svg className="w-3 h-3 transform group-hover:translate-x-1 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                            </svg>
                          </div>
                        </div>
                      </div>
                    </a>
                  </div>

                  {/* Paper 2: HETU Project - Horizontal Card */}
                  <div className="lg:col-span-2 opacity-0 animate-fade-in-up" style={{ animationDelay: '1.0s' }}>
                    <a 
                      href="https://github.com/hetu-project" 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="group relative block h-[320px] sm:h-[380px] bg-gradient-to-r from-blue-900/20 to-gray-900/30 rounded-2xl border border-gray-800 hover:border-blue-500/50 overflow-hidden transition-all duration-500 hover:scale-[1.02]"
                    >
                      {/* Background Elements */}
                      <div className="absolute inset-0 opacity-10">
                        <div className="absolute top-0 right-0 w-64 h-64 bg-blue-500/20 rounded-full blur-3xl transform translate-x-32 -translate-y-32"></div>
                      </div>

                      <div className="relative p-4 sm:p-6 h-full flex flex-col lg:flex-row gap-4 sm:gap-6">
                        {/* Image Section */}
                        <div className="relative lg:w-1/3 h-24 sm:h-32 lg:h-full rounded-xl overflow-hidden">
                          <Image
                            src="/RESEARCH AREA 2.png"
                            alt="HETU Consensus Research"
                            fill
                            className="object-cover group-hover:scale-110 transition-transform duration-700"
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-blue-900/40 via-transparent to-transparent"></div>
                          <div className="absolute a cottom-3 left-3">
                            <span className="px-2 py-1 bg-blue-500/20 backdrop-blur-sm rounded text-blue-300 text-xs font-medium">
                              Consensus
                            </span>
                          </div>
                        </div>

                        {/* Content Section */}
                        <div className="lg:w-2/3 flex flex-col justify-between">
                          <div>
                            {/* Badge */}
                            <div className="mb-4">
                              <span className="inline-flex items-center gap-2 px-3 py-1 bg-blue-500/20 border border-blue-500/30 rounded-full text-blue-400 text-xs font-medium">
                                <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
                                  <path fillRule="evenodd" d="M10 0C4.477 0 0 4.484 0 10.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0110 4.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.203 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.942.359.31.678.921.678 1.856 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0020 10.017C20 4.484 15.522 0 10 0z" clipRule="evenodd" />
                                </svg>
                                OPEN SOURCE
                              </span>
                            </div>

                            {/* Title */}
                            <h3 className="text-base sm:text-lg lg:text-xl font-bold text-white mb-3 sm:mb-4 leading-tight group-hover:text-blue-400 transition-colors duration-300 flex-grow">
                              HETU: Byzantine Fault Tolerant Consensus Protocol
                            </h3>
                          </div>

                          {/* Action Button */}
                          <div className="mt-4 sm:mt-6">
                            <div className="inline-flex items-center gap-2 text-blue-400 font-medium text-xs sm:text-sm group-hover:gap-3 transition-all duration-300">
                              <span>View on GitHub</span>
                              <svg className="w-3 h-3 transform group-hover:translate-x-1 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                              </svg>
                            </div>
                          </div>
                        </div>
                      </div>
                    </a>
                  </div>

                  {/* Paper 3: SANATA Project - Compact Card */}
                  <div className="opacity-0 animate-fade-in-up" style={{ animationDelay: '1.2s' }}>
                    <a 
                      href="https://github.com/sanata-project" 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="group relative block h-[320px] sm:h-[380px] bg-gradient-to-br from-green-900/20 to-gray-900/30 rounded-2xl border border-gray-800 hover:border-green-500/50 overflow-hidden transition-all duration-500 hover:scale-105"
                    >
                      {/* Animated Background */}
                      <div className="absolute inset-0 opacity-20">
                        <div className="absolute top-0 left-0 w-40 h-40 bg-green-500/20 rounded-full blur-3xl animate-pulse"></div>
                        <div className="absolute bottom-0 right-0 w-32 h-32 bg-green-500/10 rounded-full blur-2xl"></div>
                      </div>

                      <div className="relative p-4 sm:p-6 h-full flex flex-col">
                        {/* Header with Badge */}
                        <div className="flex items-start justify-between mb-3 sm:mb-4">
                          <span className="px-2 sm:px-3 py-1 bg-green-500/20 border border-green-500/30 rounded-full text-green-400 text-xs font-medium">
                            <span className="hidden sm:inline">P2P STORAGE</span>
                            <span className="sm:hidden">P2P</span>
                          </span>
                          <div className="w-6 h-6 sm:w-8 sm:h-8 bg-green-500/20 rounded-lg flex items-center justify-center group-hover:bg-green-500/30 transition-colors duration-300">
                            <svg className="w-3 h-3 sm:w-4 sm:h-4 text-green-400" fill="currentColor" viewBox="0 0 20 20">
                              <path d="M3 4a1 1 0 011-1h12a1 1 0 011 1v2a1 1 0 01-1 1H4a1 1 0 01-1-1V4zM3 10a1 1 0 011-1h6a1 1 0 011 1v6a1 1 0 01-1 1H4a1 1 0 01-1-1v-6zM14 9a1 1 0 00-1 1v6a1 1 0 001 1h2a1 1 0 001-1v-6a1 1 0 00-1-1h-2z" />
                            </svg>
                          </div>
                        </div>

                        {/* Image */}
                        <div className="relative mb-3 sm:mb-4 h-28 sm:h-40 rounded-lg overflow-hidden">
                          <Image
                            src="/RESEARCH AREA 3.png"
                            alt="SANATA Storage Research"
                            fill
                            className="object-cover group-hover:scale-110 transition-transform duration-700"
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-green-900/60 via-transparent to-transparent"></div>
                        </div>

                        {/* Title */}
                        <h3 className="text-base sm:text-lg font-bold text-white mb-4 sm:mb-6 leading-tight group-hover:text-green-400 transition-colors duration-300 flex-grow">
                          SANATA: Durable P2P Storage Architecture
                        </h3>

                        {/* Action */}
                        <div className="mt-auto">
                          <div className="inline-flex items-center gap-2 text-green-400 font-medium text-xs sm:text-sm group-hover:gap-3 transition-all duration-300">
                            <span>View Project</span>
                            <svg className="w-3 h-3 transform group-hover:translate-x-1 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                            </svg>
                          </div>
                        </div>
                      </div>
                    </a>
                  </div>

                  {/* Paper 4: Vault - Storage */}
                  <div className="opacity-0 animate-fade-in-up" style={{ animationDelay: '1.4s' }}>
                    <a 
                      href="https://arxiv.org/pdf/2310.08403" 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="group relative block h-[380px] bg-gradient-to-br from-emerald-900/20 to-gray-900/30 rounded-2xl border border-gray-800 hover:border-emerald-500/50 overflow-hidden transition-all duration-500 hover:scale-105"
                    >
                      {/* Background Pattern */}
                      <div className="absolute inset-0 opacity-20">
                        <div className="absolute top-4 right-4 w-24 h-24 bg-emerald-500/20 rounded-full blur-2xl"></div>
                        <div className="absolute bottom-4 left-4 w-16 h-16 bg-emerald-500/10 rounded-full blur-xl"></div>
                      </div>

                      <div className="relative p-6 h-full flex flex-col">
                        {/* Badge */}
                        <div className="mb-4">
                          <span className="inline-flex items-center gap-2 px-3 py-1 bg-emerald-500/20 border border-emerald-500/30 rounded-full text-emerald-400 text-xs font-medium">
                            <div className="w-1.5 h-1.5 bg-emerald-500 rounded-full"></div>
                            RESEARCH PUBLICATION
                          </span>
                        </div>

                        {/* Image Section */}
                        <div className="relative mb-4 h-32 rounded-lg overflow-hidden bg-gradient-to-br from-emerald-900/50 to-teal-900/50">
                          <div className="absolute inset-0 flex items-center justify-center">
                            <span className="text-emerald-300 text-lg font-medium">Storage</span>
                          </div>
                        </div>

                        {/* Title */}
                        <h3 className="text-lg font-bold text-white mb-6 leading-tight group-hover:text-emerald-400 transition-colors duration-300 flex-grow">
                          Vault: Decentralized Storage Made Durable
                        </h3>

                        {/* Action Button */}
                        <div className="mt-auto">
                          <div className="inline-flex items-center gap-2 text-emerald-400 font-medium text-sm group-hover:gap-3 transition-all duration-300">
                            <span>Read Paper</span>
                            <svg className="w-3 h-3 transform group-hover:translate-x-1 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                            </svg>
                          </div>
                        </div>
                      </div>
                    </a>
                  </div>

                  {/* Paper 5: Pegasus - Storage */}
                  <div className="opacity-0 animate-fade-in-up" style={{ animationDelay: '1.6s' }}>
                    <a 
                      href="https://www.comp.nus.edu.sg/~lijl/papers/pegasus-osdi20.pdf" 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="group relative block h-[380px] bg-gradient-to-br from-violet-900/20 to-gray-900/30 rounded-2xl border border-gray-800 hover:border-violet-500/50 overflow-hidden transition-all duration-500 hover:scale-105"
                    >
                      {/* Background Pattern */}
                      <div className="absolute inset-0 opacity-20">
                        <div className="absolute top-4 right-4 w-24 h-24 bg-violet-500/20 rounded-full blur-2xl"></div>
                        <div className="absolute bottom-4 left-4 w-16 h-16 bg-violet-500/10 rounded-full blur-xl"></div>
                      </div>

                      <div className="relative p-6 h-full flex flex-col">
                        {/* Badge */}
                        <div className="mb-4">
                          <span className="inline-flex items-center gap-2 px-3 py-1 bg-violet-500/20 border border-violet-500/30 rounded-full text-violet-400 text-xs font-medium">
                            <div className="w-1.5 h-1.5 bg-violet-500 rounded-full"></div>
                            RESEARCH PUBLICATION
                          </span>
                        </div>

                        {/* Image Section */}
                        <div className="relative mb-4 h-32 rounded-lg overflow-hidden bg-gradient-to-br from-violet-900/50 to-purple-900/50">
                          <div className="absolute inset-0 flex items-center justify-center">
                            <span className="text-violet-300 text-lg font-medium">Storage</span>
                          </div>
                        </div>

                        {/* Title */}
                        <h3 className="text-lg font-bold text-white mb-6 leading-tight group-hover:text-violet-400 transition-colors duration-300 flex-grow">
                          Pegasus: Tolerating Skewed Workloads in Distributed Storage
                        </h3>

                        {/* Action Button */}
                        <div className="mt-auto">
                          <div className="inline-flex items-center gap-2 text-violet-400 font-medium text-sm group-hover:gap-3 transition-all duration-300">
                            <span>Read Paper</span>
                            <svg className="w-3 h-3 transform group-hover:translate-x-1 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                            </svg>
                          </div>
                        </div>
                      </div>
                    </a>
                  </div>

                  {/* Paper 6: Eris - Storage */}
                  <div className="opacity-0 animate-fade-in-up" style={{ animationDelay: '1.8s' }}>
                    <a 
                      href="https://www.comp.nus.edu.sg/~lijl/papers/eris-sosp17.pdf" 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="group relative block h-[380px] bg-gradient-to-br from-rose-900/20 to-gray-900/30 rounded-2xl border border-gray-800 hover:border-rose-500/50 overflow-hidden transition-all duration-500 hover:scale-105"
                    >
                      {/* Background Pattern */}
                      <div className="absolute inset-0 opacity-20">
                        <div className="absolute top-4 right-4 w-24 h-24 bg-rose-500/20 rounded-full blur-2xl"></div>
                        <div className="absolute bottom-4 left-4 w-16 h-16 bg-rose-500/10 rounded-full blur-xl"></div>
                      </div>

                      <div className="relative p-6 h-full flex flex-col">
                        {/* Badge */}
                        <div className="mb-4">
                          <span className="inline-flex items-center gap-2 px-3 py-1 bg-rose-500/20 border border-rose-500/30 rounded-full text-rose-400 text-xs font-medium">
                            <div className="w-1.5 h-1.5 bg-rose-500 rounded-full"></div>
                            RESEARCH PUBLICATION
                          </span>
                        </div>

                        {/* Image Section */}
                        <div className="relative mb-4 h-32 rounded-lg overflow-hidden bg-gradient-to-br from-rose-900/50 to-pink-900/50">
                          <div className="absolute inset-0 flex items-center justify-center">
                            <span className="text-rose-300 text-lg font-medium">Storage</span>
                          </div>
                        </div>

                        {/* Title */}
                        <h3 className="text-lg font-bold text-white mb-6 leading-tight group-hover:text-rose-400 transition-colors duration-300 flex-grow">
                          Eris: Coordination-Free Consistent Transactions
                        </h3>

                        {/* Action Button */}
                        <div className="mt-auto">
                          <div className="inline-flex items-center gap-2 text-rose-400 font-medium text-sm group-hover:gap-3 transition-all duration-300">
                            <span>Read Paper</span>
                            <svg className="w-3 h-3 transform group-hover:translate-x-1 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                            </svg>
                          </div>
                        </div>
                      </div>
                    </a>
                  </div>

                  {/* Paper 7: NeoBFT - Consensus */}
                  <div className="opacity-0 animate-fade-in-up" style={{ animationDelay: '2.0s' }}>
                    <a 
                      href="https://dl.acm.org/doi/pdf/10.1145/3603269.3604874" 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="group relative block h-[380px] bg-gradient-to-br from-sky-900/20 to-gray-900/30 rounded-2xl border border-gray-800 hover:border-sky-500/50 overflow-hidden transition-all duration-500 hover:scale-105"
                    >
                      {/* Background Pattern */}
                      <div className="absolute inset-0 opacity-20">
                        <div className="absolute top-4 right-4 w-24 h-24 bg-sky-500/20 rounded-full blur-2xl"></div>
                        <div className="absolute bottom-4 left-4 w-16 h-16 bg-sky-500/10 rounded-full blur-xl"></div>
                      </div>

                      <div className="relative p-6 h-full flex flex-col">
                        {/* Badge */}
                        <div className="mb-4">
                          <span className="inline-flex items-center gap-2 px-3 py-1 bg-sky-500/20 border border-sky-500/30 rounded-full text-sky-400 text-xs font-medium">
                            <div className="w-1.5 h-1.5 bg-sky-500 rounded-full"></div>
                            RESEARCH PUBLICATION
                          </span>
                        </div>

                        {/* Image Section */}
                        <div className="relative mb-4 h-32 rounded-lg overflow-hidden bg-gradient-to-br from-sky-900/50 to-blue-900/50">
                          <div className="absolute inset-0 flex items-center justify-center">
                            <span className="text-sky-300 text-lg font-medium">Consensus</span>
                          </div>
                        </div>

                        {/* Title */}
                        <h3 className="text-lg font-bold text-white mb-6 leading-tight group-hover:text-sky-400 transition-colors duration-300 flex-grow">
                          NeoBFT: Accelerating Byzantine Fault Tolerance
                        </h3>

                        {/* Action Button */}
                        <div className="mt-auto">
                          <div className="inline-flex items-center gap-2 text-sky-400 font-medium text-sm group-hover:gap-3 transition-all duration-300">
                            <span>Read Paper</span>
                            <svg className="w-3 h-3 transform group-hover:translate-x-1 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                            </svg>
                          </div>
                        </div>
                      </div>
                    </a>
                  </div>

                  {/* Paper 8: Just Say NO to Paxos - Consensus */}
                  <div className="opacity-0 animate-fade-in-up" style={{ animationDelay: '2.2s' }}>
                    <a 
                      href="https://www.comp.nus.edu.sg/~lijl/papers/nopaxos-osdi16.pdf" 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="group relative block h-[380px] bg-gradient-to-br from-amber-900/20 to-gray-900/30 rounded-2xl border border-gray-800 hover:border-amber-500/50 overflow-hidden transition-all duration-500 hover:scale-105"
                    >
                      {/* Background Pattern */}
                      <div className="absolute inset-0 opacity-20">
                        <div className="absolute top-4 right-4 w-24 h-24 bg-amber-500/20 rounded-full blur-2xl"></div>
                        <div className="absolute bottom-4 left-4 w-16 h-16 bg-amber-500/10 rounded-full blur-xl"></div>
                      </div>

                      <div className="relative p-6 h-full flex flex-col">
                        {/* Badge */}
                        <div className="mb-4">
                          <span className="inline-flex items-center gap-2 px-3 py-1 bg-amber-500/20 border border-amber-500/30 rounded-full text-amber-400 text-xs font-medium">
                            <div className="w-1.5 h-1.5 bg-amber-500 rounded-full"></div>
                            RESEARCH PUBLICATION
                          </span>
                        </div>

                        {/* Image Section */}
                        <div className="relative mb-4 h-32 rounded-lg overflow-hidden bg-gradient-to-br from-amber-900/50 to-yellow-900/50">
                          <div className="absolute inset-0 flex items-center justify-center">
                            <span className="text-amber-300 text-lg font-medium">Consensus</span>
                          </div>
                        </div>

                        {/* Title */}
                        <h3 className="text-lg font-bold text-white mb-6 leading-tight group-hover:text-amber-400 transition-colors duration-300 flex-grow">
                          Just Say NO to Paxos Overhead
                        </h3>

                        {/* Action Button */}
                        <div className="mt-auto">
                          <div className="inline-flex items-center gap-2 text-amber-400 font-medium text-sm group-hover:gap-3 transition-all duration-300">
                            <span>Read Paper</span>
                            <svg className="w-3 h-3 transform group-hover:translate-x-1 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                            </svg>
                          </div>
                        </div>
                      </div>
                    </a>
                  </div>

                </div>
              </div>

              {/* Section 2: Research Insights & Philosophy */}
              <div className="mb-16 sm:mb-20 lg:mb-24">
                {/* Section Header */}
                <div className="text-center mb-12 sm:mb-16 lg:mb-20 opacity-0 animate-fade-in-up" style={{ animationDelay: '2.4s' }}>
                  <div className="inline-block relative">
                    <h2 
                      className="text-[24px] sm:text-[28px] lg:text-[40px] font-bold text-white mb-4 sm:mb-6 relative z-10"
                      style={{ fontFamily: 'var(--font-ibm-plex-mono)' }}
                    >
                      Research Insights & Philosophy
                    </h2>
                    <div className="absolute -bottom-2 left-1/2 transform -translate-x-1/2 w-16 sm:w-24 h-1 bg-gradient-to-r from-transparent via-purple-500 to-transparent"></div>
                  </div>
                  <p 
                    className="text-[14px] sm:text-[16px] lg:text-[18px] text-gray-400 max-w-3xl mx-auto leading-relaxed px-4 sm:px-0"
                    style={{ fontFamily: 'var(--font-ibm-plex-mono)' }}
                  >
                    Our foundational thinking, ongoing research insights, and philosophical approach to trust-minimization and decentralized systems.
                  </p>
                </div>

                {/* Masonry-style Grid for Insights */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
                  
                  {/* Insight 1: Trust & Causality - Vertical Card */}
                  <div className="md:col-span-2 lg:col-span-1 opacity-0 animate-fade-in-up" style={{ animationDelay: '2.6s' }}>
                    <a 
                      href="/insights/trust-causality" 
                      className="group relative block h-[280px] sm:h-[320px] bg-gradient-to-br from-purple-900/20 to-gray-900/30 rounded-2xl border border-gray-800 hover:border-purple-500/50 overflow-hidden transition-all duration-500 hover:scale-105"
                    >
                      {/* Background Pattern */}
                      <div className="absolute inset-0 opacity-20">
                        <div className="absolute top-4 right-4 w-24 h-24 bg-purple-500/20 rounded-full blur-2xl"></div>
                        <div className="absolute bottom-4 left-4 w-16 h-16 bg-purple-500/10 rounded-full blur-xl"></div>
                      </div>

                      <div className="relative p-4 sm:p-6 h-full flex flex-col">
                        {/* Badge */}
                        <div className="mb-3 sm:mb-4">
                          <span className="inline-flex items-center gap-2 px-2 sm:px-3 py-1 bg-purple-500/20 border border-purple-500/30 rounded-full text-purple-400 text-xs font-medium">
                            <div className="w-1.5 h-1.5 bg-purple-500 rounded-full"></div>
                            <span className="hidden sm:inline">RESEARCH INSIGHT</span>
                            <span className="sm:hidden">INSIGHT</span>
                          </span>
                        </div>

                        {/* Content */}
                        <div className="flex-grow">
                          <h3 className="text-base sm:text-lg font-bold text-white mb-3 sm:mb-4 leading-tight group-hover:text-purple-400 transition-colors duration-300">
                            Analyzing Trust with Causality in Distributed Systems
                          </h3>
                        </div>

                        {/* Action */}
                        <div className="mt-auto">
                          <div className="inline-flex items-center gap-2 text-purple-400 font-medium text-xs sm:text-sm group-hover:gap-3 transition-all duration-300">
                            <span>Read Article</span>
                            <svg className="w-3 h-3 transform group-hover:translate-x-1 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                            </svg>
                          </div>
                        </div>
                      </div>
                    </a>
                  </div>

                  {/* Insight 2: Durable P2P Storage */}
                  <div className="opacity-0 animate-fade-in-up" style={{ animationDelay: '2.8s' }}>
                    <a 
                      href="/insights/durable-p2p" 
                      className="group relative block h-[280px] sm:h-[320px] bg-gradient-to-br from-cyan-900/20 to-gray-900/30 rounded-2xl border border-gray-800 hover:border-cyan-500/50 overflow-hidden transition-all duration-500 hover:scale-105"
                    >
                      {/* Background Pattern */}
                      <div className="absolute inset-0 opacity-20">
                        <div className="absolute top-4 right-4 w-24 h-24 bg-cyan-500/20 rounded-full blur-2xl"></div>
                        <div className="absolute bottom-4 left-4 w-16 h-16 bg-cyan-500/10 rounded-full blur-xl"></div>
                      </div>

                      <div className="relative p-4 sm:p-6 h-full flex flex-col">
                        {/* Badge */}
                        <div className="mb-3 sm:mb-4">
                          <span className="inline-flex items-center gap-2 px-2 sm:px-3 py-1 bg-cyan-500/20 border border-cyan-500/30 rounded-full text-cyan-400 text-xs font-medium">
                            <div className="w-1.5 h-1.5 bg-cyan-500 rounded-full"></div>
                            <span className="hidden sm:inline">RESEARCH INSIGHT</span>
                            <span className="sm:hidden">INSIGHT</span>
                          </span>
                        </div>

                        {/* Content */}
                        <div className="flex-grow">
                          <h3 className="text-base sm:text-lg font-bold text-white mb-4 sm:mb-6 leading-tight group-hover:text-cyan-400 transition-colors duration-300">
                            Designing a Durable P2P Storage System — Part 1
                          </h3>
                        </div>

                        {/* Action */}
                        <div className="mt-auto">
                          <div className="inline-flex items-center gap-2 text-cyan-400 font-medium text-xs sm:text-sm group-hover:gap-3 transition-all duration-300">
                            <span>Read Article</span>
                            <svg className="w-3 h-3 transform group-hover:translate-x-1 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                            </svg>
                          </div>
                        </div>
                      </div>
                    </a>
                  </div>

                  {/* Insight 3: Manifesto - Wide Card */}
                  <div className="md:col-span-2 lg:col-span-1 opacity-0 animate-fade-in-up" style={{ animationDelay: '3.0s' }}>
                    <a 
                      href="/insights/manifesto" 
                      className="group relative block h-[280px] sm:h-[320px] bg-gradient-to-br from-indigo-900/20 to-gray-900/30 rounded-2xl border border-gray-800 hover:border-indigo-500/50 overflow-hidden transition-all duration-500 hover:scale-105"
                    >
                      {/* Background Pattern */}
                      <div className="absolute inset-0 opacity-20">
                        <div className="absolute top-4 right-4 w-24 h-24 bg-indigo-500/20 rounded-full blur-2xl"></div>
                        <div className="absolute bottom-4 left-4 w-16 h-16 bg-indigo-500/10 rounded-full blur-xl"></div>
                      </div>

                      <div className="relative p-4 sm:p-6 h-full flex flex-col">
                        {/* Badge */}
                        <div className="mb-3 sm:mb-4">
                          <span className="inline-flex items-center gap-2 px-2 sm:px-3 py-1 bg-indigo-500/20 border border-indigo-500/30 rounded-full text-indigo-400 text-xs font-medium">
                            <div className="w-1.5 h-1.5 bg-indigo-500 rounded-full"></div>
                            <span className="hidden sm:inline">FOUNDATIONAL MANIFESTO</span>
                            <span className="sm:hidden">MANIFESTO</span>
                          </span>
                        </div>

                        {/* Content */}
                        <div className="flex-grow">
                          <h3 className="text-base sm:text-lg font-bold text-white mb-4 sm:mb-6 leading-tight group-hover:text-indigo-400 transition-colors duration-300">
                            Manifesto 0.1: Trust Through Trust-Minimization
                          </h3>
                        </div>

                        {/* Action */}
                        <div className="mt-auto">
                          <div className="inline-flex items-center gap-2 text-indigo-400 font-medium text-xs sm:text-sm group-hover:gap-3 transition-all duration-300">
                            <span>Read Article</span>
                            <svg className="w-3 h-3 transform group-hover:translate-x-1 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                            </svg>
                          </div>
                        </div>
                      </div>
                    </a>
                  </div>

                </div>
              </div>

            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default ResearchPage;