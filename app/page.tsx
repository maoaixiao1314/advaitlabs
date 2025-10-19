import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import AboutSection from './components/AboutSection';
import WhyAdvaitaSection from './components/WhyAdvaitaSection';
import WhatWeBuildSection from './components/WhatWeBuildSection';
import Footer from './components/Footer';

export default function Home() {
  return (
    <div className="bg-black min-h-screen">
      <Navbar />
      <HeroSection />
      <AboutSection />
      <WhyAdvaitaSection />
      <WhatWeBuildSection />
      <Footer />
    </div>
  );
}
